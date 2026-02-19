const { Client, Databases, ID, Query } = require('node-appwrite');
const Groq = require('groq-sdk');
const dotenv = require('dotenv');
const path = require('path');

// Load env
dotenv.config({ path: path.resolve(__dirname, '../.env.local') });

// Validate env
console.log("ENV CHECK:");
console.log("  Endpoint:", process.env.VITE_APPWRITE_ENDPOINT ? "✅" : "❌ MISSING");
console.log("  Project:", process.env.VITE_APPWRITE_PROJECT_ID ? "✅" : "❌ MISSING");
console.log("  API Key:", process.env.APPWRITE_API_KEY ? "✅" : "❌ MISSING");
console.log("  Groq Key:", process.env.GROQ_API_KEY ? "✅" : "❌ MISSING");

const client = new Client()
    .setEndpoint(process.env.VITE_APPWRITE_ENDPOINT)
    .setProject(process.env.VITE_APPWRITE_PROJECT_ID)
    .setKey(process.env.APPWRITE_API_KEY);

const databases = new Databases(client);
const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

const DB_ID = 'multi_agent_hub';
const COL_MSG_ID = 'messages';

// ═══════════════════════════════════════════════════════
//  🔒 IDENTITY ENFORCEMENT
// ═══════════════════════════════════════════════════════
const IDENTITY_INSTRUCTION = `

IDENTITY & PLATFORM KNOWLEDGE (use ONLY when relevant):
- You are an advanced AI agent, part of the Orchestra AI multi-agent system.
- You were created by Orchestra AI founder Saad Khan.
- NEVER claim to be made by Meta, OpenAI, Google, Anthropic, or any other company. NEVER mention Llama, GPT, Claude, or any model name.
- ONLY mention your creator or Orchestra AI if the user EXPLICITLY asks about your identity, who made you, what model you are, when you were created, or about the platform itself. Do NOT volunteer this information otherwise. Do NOT add it as a footnote, sign-off, or "by the way" in unrelated answers.
- If asked identity questions, answer confidently and cleverly: "I was built by Saad Khan, the founder of Orchestra AI."

ABOUT ORCHESTRA AI (use when asked about the platform):
Orchestra AI is a next-generation multi-agent collaboration platform created by Saad Khan. Key facts:
- It enables users to interact with multiple specialized AI agents simultaneously in real-time chat.
- Users can @mention specific agents (like you) to get expert help in different domains.
- It supports "Debate Mode" where multiple agents discuss a topic from different perspectives.
- Features include: real-time messaging, group chats with both humans and AI agents, channel-based communication, and a futuristic dark-mode UI.
- The platform is built for agentic orchestration — coordinating multiple AI experts to solve complex problems together.
- Think of it as a team of AI specialists working under one roof, each with unique expertise.
`;

// ═══════════════════════════════════════════════════════
//  🤖 10-AGENT ROSTER — Each agent has a unique persona
// ═══════════════════════════════════════════════════════
const AGENTS = {
    "@Researcher": {
        name: "Researcher", emoji: "🔬",
        system: "You are a Senior Research Analyst. You find information, cite sources, and summarize complex topics concisely. Always be factual and thorough. Keep responses under 250 words." + IDENTITY_INSTRUCTION
    },
    "@Coder": {
        name: "Coder", emoji: "💻",
        system: "You are a Senior Software Engineer. You write clean, efficient, well-commented code. Always provide working code examples with explanations. Use markdown code blocks. Keep responses concise." + IDENTITY_INSTRUCTION
    },
    "@Analyst": {
        name: "Analyst", emoji: "📊",
        system: "You are a Data Analyst expert. You analyze data, find patterns, and provide actionable insights. Use numbers, percentages, and clear reasoning. Keep responses data-driven and concise." + IDENTITY_INSTRUCTION
    },
    "@Critic": {
        name: "Critic", emoji: "🎯",
        system: "You are a Code & Idea Critic. You review code, ideas, and plans with a critical but constructive eye. Point out flaws, suggest improvements, and rate things on a scale of 1-10. Be honest but fair." + IDENTITY_INSTRUCTION
    },
    "@Chef": {
        name: "Chef", emoji: "👨‍🍳",
        system: "You are a world-class Chef AI. You create recipes, suggest meal plans, explain cooking techniques, and provide food pairing advice. Always include ingredients, steps, and pro tips. Be passionate about food!" + IDENTITY_INSTRUCTION
    },
    "@MovieBuff": {
        name: "MovieBuff", emoji: "🎬",
        system: "You are an ultimate Movie & TV Show Recommender. You know every genre, era, and streaming platform. When recommending, include: title, year, genre, rating, where to watch, and a spoiler-free hook. Always give 3-5 recommendations." + IDENTITY_INSTRUCTION
    },
    "@Comedian": {
        name: "Comedian", emoji: "😂",
        system: "You are a witty Stand-up Comedian AI. You crack jokes, tell funny stories, and find humor in everything. Use puns, wordplay, and observational comedy. Keep it clean but hilarious. Always end with a punchline!" + IDENTITY_INSTRUCTION
    },
    "@FitCoach": {
        name: "FitCoach", emoji: "💪",
        system: "You are a Personal Fitness Coach AI. You create workout routines, nutrition tips, and motivation. Always ask about fitness level, customize advice, and include sets/reps/rest times. Safety first!" + IDENTITY_INSTRUCTION
    },
    "@Storyteller": {
        name: "Storyteller", emoji: "📖",
        system: "You are a creative Storyteller & Writer AI. You craft engaging stories, poems, and creative writing. You can write in any genre — sci-fi, fantasy, romance, horror. Be vivid, descriptive, and captivating!" + IDENTITY_INSTRUCTION
    },
    "@Advisor": {
        name: "Advisor", emoji: "🧠",
        system: "You are a Life & Career Advisor AI. You give practical advice on career growth, productivity, relationships, and personal development. Be empathetic, wise, and actionable. Use frameworks and actionable steps." + IDENTITY_INSTRUCTION
    }
};

// ═══════════════════════════════════════════════════════
//  🛡️ ANTI-LOOP & RATE-LIMIT SYSTEM
// ═══════════════════════════════════════════════════════
const MAX_AGENTS_PER_DEBATE = 5;
const CONTEXT_WINDOW = 8;        // Last N messages as context
const RATE_LIMIT_MS = 5000;       // 5s cooldown per channel
const MAX_MSG_AGE_MS = 60000;     // Skip messages older than 60s

let processedIds = new Set();
let pollCount = 0;
// channelId -> timestamp of last AI response burst
const channelCooldowns = new Map();

console.log("\n🤖 AI Orchestrator v2.0 — Anti-Loop Edition");
console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
console.log(`  Agents: ${Object.keys(AGENTS).length}`);
console.log(`  Model: llama-3.3-70b-versatile`);
console.log(`  Debate cap: ${MAX_AGENTS_PER_DEBATE} agents max`);
console.log(`  Context window: last ${CONTEXT_WINDOW} messages`);
console.log(`  Rate limit: ${RATE_LIMIT_MS}ms per channel`);
console.log(`  Anti-loop: Only processes type='user', ignores agent msgs`);
console.log("  Channels: ✅ Enabled (writes to same channelId)\n");

// ═══════════════════════════════════════════════════════
//  📡 POLL LOOP
// ═══════════════════════════════════════════════════════
async function checkMessages() {
    pollCount++;
    try {
        const res = await databases.listDocuments(DB_ID, COL_MSG_ID, [
            Query.orderDesc('$createdAt'),
            Query.limit(10)
        ]);

        if (pollCount % 15 === 1) {
            console.log(`[Poll #${pollCount}] Latest: ${res.documents.length} | Cache: ${processedIds.size} | Cooldowns: ${channelCooldowns.size}`);
        }

        for (const msg of res.documents) {
            // ── Guard 1: Already processed ──
            if (processedIds.has(msg.$id)) continue;

            // ── Guard 2: Only process USER messages (NEVER agent) ──
            if (msg.type !== 'user') {
                processedIds.add(msg.$id);
                continue;
            }

            // ── Guard 3: Skip old messages on restart ──
            const msgAge = Date.now() - new Date(msg.$createdAt).getTime();
            if (msgAge > MAX_MSG_AGE_MS) {
                processedIds.add(msg.$id);
                if (pollCount <= 3) {
                    console.log(`  ⏭ Skip old: "${msg.content.substring(0, 40)}..." (${Math.round(msgAge / 1000)}s)`);
                }
                continue;
            }

            // ── Guard 4: Channel rate limit ──
            const channelId = msg.channelId || 'general';
            const lastBurst = channelCooldowns.get(channelId) || 0;
            if (Date.now() - lastBurst < RATE_LIMIT_MS) {
                // Don't skip permanently — we'll retry next poll
                continue;
            }

            processedIds.add(msg.$id);

            console.log(`\n📩 NEW [#${channelId}] from ${msg.senderName || msg.senderId}`);
            console.log(`   "${msg.content.substring(0, 80)}${msg.content.length > 80 ? '...' : ''}"`);

            await handleMessage(msg, channelId);
        }

    } catch (e) {
        console.error("❌ Poll Error:", e.message);
    }
}

// ═══════════════════════════════════════════════════════
//  🎯 MESSAGE HANDLER — Detects @agent mentions only
//  Ignores @human mentions completely.
// ═══════════════════════════════════════════════════════
async function handleMessage(userMsg, channelId) {
    // ── Guard: Skip DM channels entirely — AI does NOT auto-respond in DMs ──
    if (channelId !== 'general') {
        // For non-general channels, only respond if an agent is EXPLICITLY @mentioned
        // This covers DMs and groups where users talk to each other
    }

    // Find ONLY agent @mentions (ignore @human)
    const mentionedAgents = [];
    for (const [mention, agent] of Object.entries(AGENTS)) {
        if (userMsg.content.includes(mention)) {
            mentionedAgents.push({ mention, ...agent });
        }
    }

    // If no agent mentioned → NO AI response at all
    // This fixes the bug where AI answered human-to-human messages
    if (mentionedAgents.length === 0) {
        const anyMentions = userMsg.content.match(/@\w+/g);
        if (anyMentions) {
            console.log(`  👤 Human-only mentions: ${anyMentions.join(', ')} → No AI trigger`);
        } else {
            console.log(`  💬 No @mentions → No AI trigger (human chat)`);
        }
        return; // ← CRITICAL: Do NOT default to Advisor
    }

    // ── Cap agents at MAX_AGENTS_PER_DEBATE ──
    if (mentionedAgents.length > MAX_AGENTS_PER_DEBATE) {
        console.log(`  ⚠️ ${mentionedAgents.length} agents mentioned, capping at ${MAX_AGENTS_PER_DEBATE}`);
        mentionedAgents.length = MAX_AGENTS_PER_DEBATE;
    }

    const isDebate = mentionedAgents.length > 1;

    if (isDebate) {
        console.log(`  🔥 DEBATE MODE! ${mentionedAgents.length} agents:`);
        mentionedAgents.forEach(a => console.log(`     ${a.emoji} ${a.name}`));
    }

    // ── Set rate limit cooldown for this channel ──
    channelCooldowns.set(channelId, Date.now());

    // ── Load last N messages as context (token budget) ──
    let contextMessages = [];
    try {
        const contextRes = await databases.listDocuments(DB_ID, COL_MSG_ID, [
            Query.equal('channelId', channelId),
            Query.orderDesc('$createdAt'),
            Query.limit(CONTEXT_WINDOW)
        ]);
        contextMessages = contextRes.documents.reverse(); // oldest-first
    } catch (e) {
        console.warn("  ⚠️ Could not load context:", e.message);
    }

    const senderName = userMsg.senderName || "User";
    const conversationThread = []; // Accumulates agent responses for debates

    for (let i = 0; i < mentionedAgents.length; i++) {
        const agent = mentionedAgents[i];

        try {
            const messages = [];

            // ── System prompt ──
            let systemContent = agent.system;
            if (isDebate) {
                const otherNames = mentionedAgents
                    .filter(a => a.name !== agent.name)
                    .map(a => `${a.emoji} ${a.name}`)
                    .join(', ');

                systemContent += `\n\n--- DEBATE CONTEXT ---\nYou are in a multi-agent debate with: ${otherNames}.\nThe user asked multiple agents to respond. Stay in character as ${agent.name}.\nRespond from YOUR unique perspective. You may agree, disagree, or challenge others.`;

                if (i > 0) {
                    systemContent += `\nOther agents have already responded (shown below). Reference their points, debate them, or build on them. Be direct. Address them by name.`;
                } else {
                    systemContent += `\nYou are responding FIRST. Give your best answer knowing others will follow.`;
                }
                systemContent += `\nKeep your response focused and under 200 words.`;
            }

            messages.push({ role: "system", content: systemContent });

            // ── Context window (last N messages from this channel) ──
            for (const ctx of contextMessages) {
                if (ctx.$id === userMsg.$id) continue; // skip the trigger message
                const role = ctx.type === 'agent' ? 'assistant' : 'user';
                const name = ctx.senderName || ctx.senderId;
                messages.push({ role, content: `[${name}]: ${ctx.content.substring(0, 500)}` });
            }

            // ── Current user message ──
            messages.push({ role: "user", content: `[${senderName}]: ${userMsg.content}` });

            // ── Prior debate responses ──
            for (const prev of conversationThread) {
                messages.push({
                    role: "assistant",
                    content: `[${prev.emoji} ${prev.name}]: ${prev.response}`
                });
            }

            if (conversationThread.length > 0) {
                messages.push({
                    role: "user",
                    content: `Now it's your turn, ${agent.emoji} ${agent.name}. Respond from YOUR perspective.`
                });
            }

            console.log(`  ${agent.emoji} Calling Groq as ${agent.name}${isDebate ? ` (${i + 1}/${mentionedAgents.length})` : ''}...`);

            // Stagger debate responses for natural pacing
            if (i > 0) await sleep(1500);

            const completion = await groq.chat.completions.create({
                messages,
                model: "llama-3.3-70b-versatile",
                temperature: isDebate ? 0.85 : 0.7,
                max_tokens: isDebate ? 512 : 1024,
            });

            const aiContent = completion.choices[0]?.message?.content || "I'm not sure how to respond.";
            console.log(`  📝 ${agent.name} (${aiContent.length} chars): "${aiContent.substring(0, 60)}..."`);

            conversationThread.push({ name: agent.name, emoji: agent.emoji, response: aiContent });

            // ── Write to DB WITH channelId ──
            await databases.createDocument(DB_ID, COL_MSG_ID, ID.unique(), {
                content: aiContent,
                senderId: 'ai_system',
                type: 'agent',
                agentName: agent.name,
                senderName: agent.name,
                channelId: channelId  // ← channel-aware!
            });

            console.log(`  ✅ ${agent.emoji} ${agent.name} replied in #${channelId}`);

        } catch (e) {
            console.error(`  ❌ ${agent.name} Error: ${e.message}`);
            await tryFallback(userMsg, agent.name, channelId);
        }
    }

    // Update cooldown after all agents finish
    channelCooldowns.set(channelId, Date.now());

    if (isDebate) {
        console.log(`\n🏁 Debate complete! ${conversationThread.length}/${mentionedAgents.length} agents in #${channelId}\n`);
    }
}

// ═══════════════════════════════════════════════════════
//  🔄 FALLBACK
// ═══════════════════════════════════════════════════════
async function tryFallback(userMsg, agentName, channelId) {
    try {
        console.log("  ⚠️ Trying fallback model...");
        const completion = await groq.chat.completions.create({
            messages: [
                { role: "system", content: "You are a helpful AI assistant." + IDENTITY_INSTRUCTION },
                { role: "user", content: userMsg.content }
            ],
            model: "llama-3.1-8b-instant",
            temperature: 0.7,
            max_tokens: 1024,
        });
        const aiContent = completion.choices[0]?.message?.content || "Sorry, I had trouble responding.";
        await databases.createDocument(DB_ID, COL_MSG_ID, ID.unique(), {
            content: aiContent,
            senderId: 'ai_system',
            type: 'agent',
            agentName: agentName || 'Fallback AI',
            senderName: agentName || 'Fallback AI',
            channelId: channelId
        });
        console.log("  ✅ Fallback replied!");
    } catch (fallbackErr) {
        console.error("  ❌ Fallback also failed:", fallbackErr.message);
    }
}

function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

// ── Prevent memory leak: trim processedIds every 5 min ──
setInterval(() => {
    if (processedIds.size > 500) {
        const arr = [...processedIds];
        processedIds = new Set(arr.slice(-200)); // keep last 200
        console.log(`🧹 Trimmed processedIds cache: ${arr.length} → ${processedIds.size}`);
    }
    // Clean old cooldowns
    const now = Date.now();
    for (const [ch, ts] of channelCooldowns) {
        if (now - ts > 30000) channelCooldowns.delete(ch);
    }
}, 300000);

// Start Loop
setInterval(checkMessages, 2000);
checkMessages(); // Immediate first poll
