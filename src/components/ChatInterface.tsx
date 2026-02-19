import { useState, useEffect, useRef, useLayoutEffect, useCallback } from 'react';
import { Send, Sparkles, Loader2, ArrowDown, AtSign, Hash, Trash2, MessageSquarePlus, History, ChevronUp, Reply, X, Microscope, Terminal, LineChart, Target, ChefHat, Clapperboard, Drama, Dumbbell, BookOpen, BrainCircuit } from 'lucide-react';
import { cn } from '../lib/utils';
import { useUser } from '@clerk/clerk-react';
import { client, databases } from '../lib/appwrite';
import { ID, Query } from 'appwrite';

const DB_ID = 'multi_agent_hub';
const COL_MSG_ID = 'messages';
const COL_USERS = 'users';
const PAGE_SIZE = 50;

const AGENT_LIST = [
    { name: "Researcher", icon: Microscope, color: 'text-cyan-400', bg: 'bg-cyan-500/10 border-cyan-500/20 shadow-[0_0_10px_rgba(34,211,238,0.2)]', desc: "Research & summarize", type: 'agent' as const },
    { name: "Coder", icon: Terminal, color: 'text-emerald-400', bg: 'bg-emerald-500/10 border-emerald-500/20 shadow-[0_0_10px_rgba(52,211,153,0.2)]', desc: "Write clean code", type: 'agent' as const },
    { name: "Analyst", icon: LineChart, color: 'text-orange-400', bg: 'bg-orange-500/10 border-orange-500/20 shadow-[0_0_10px_rgba(251,146,60,0.2)]', desc: "Data & insights", type: 'agent' as const },
    { name: "Critic", icon: Target, color: 'text-red-400', bg: 'bg-red-500/10 border-red-500/20 shadow-[0_0_10px_rgba(248,113,113,0.2)]', desc: "Review & critique", type: 'agent' as const },
    { name: "Chef", icon: ChefHat, color: 'text-yellow-400', bg: 'bg-yellow-500/10 border-yellow-500/20 shadow-[0_0_10px_rgba(250,204,21,0.2)]', desc: "Recipes & cooking", type: 'agent' as const },
    { name: "MovieBuff", icon: Clapperboard, color: 'text-purple-400', bg: 'bg-purple-500/10 border-purple-500/20 shadow-[0_0_10px_rgba(192,132,252,0.2)]', desc: "Movie recs", type: 'agent' as const },
    { name: "Comedian", icon: Drama, color: 'text-pink-400', bg: 'bg-pink-500/10 border-pink-500/20 shadow-[0_0_10px_rgba(244,114,182,0.2)]', desc: "Jokes & humor", type: 'agent' as const },
    { name: "FitCoach", icon: Dumbbell, color: 'text-rose-400', bg: 'bg-rose-500/10 border-rose-500/20 shadow-[0_0_10px_rgba(251,113,133,0.2)]', desc: "Fitness tips", type: 'agent' as const },
    { name: "Storyteller", icon: BookOpen, color: 'text-indigo-400', bg: 'bg-indigo-500/10 border-indigo-500/20 shadow-[0_0_10px_rgba(129,140,248,0.2)]', desc: "Creative writing", type: 'agent' as const },
    { name: "Advisor", icon: BrainCircuit, color: 'text-teal-400', bg: 'bg-teal-500/10 border-teal-500/20 shadow-[0_0_10px_rgba(45,212,191,0.2)]', desc: "Life & career", type: 'agent' as const },
];

interface Message {
    $id: string;
    senderId: string;
    senderName?: string;
    content: string;
    type: 'user' | 'agent';
    agentName?: string;
    channelId?: string;
    replyToId?: string;
    replyToContent?: string;
    replyToSender?: string;
    $createdAt: string;
}

interface MentionOption {
    name: string;
    icon?: any;
    color?: string;
    bg?: string;
    emoji?: string; // fallback for humans
    desc: string;
    type: 'agent' | 'human';
}

interface ChatInterfaceProps {
    channelId?: string;
    onToggleSidebar?: () => void;
}

const agentConfigMap: Record<string, { icon: any, color: string, bg: string }> = {};
AGENT_LIST.forEach(a => { agentConfigMap[a.name] = { icon: a.icon, color: a.color, bg: a.bg }; });

/* ───────────────────────────────────────────────
   Simple markdown renderer for AI responses
   ─────────────────────────────────────────────── */
function RenderContent({ text }: { text: string }) {
    const parts = text.split(/(```[\s\S]*?```)/g);

    return (
        <>
            {parts.map((part, i) => {
                if (part.startsWith('```') && part.endsWith('```')) {
                    const code = part.slice(3, -3);
                    const nl = code.indexOf('\n');
                    const lang = nl > 0 ? code.substring(0, nl).trim() : '';
                    const body = nl > 0 ? code.substring(nl + 1) : code;
                    return (
                        <div key={i} className="my-2.5 rounded-xl overflow-hidden border border-white/[0.06]">
                            {lang && (
                                <div className="flex items-center justify-between bg-white/[0.04] px-3.5 py-1.5 text-[10px] font-mono text-slate-500 uppercase tracking-wider border-b border-white/[0.04]">
                                    <span>{lang}</span>
                                    <button
                                        onClick={() => navigator.clipboard.writeText(body)}
                                        className="text-[9px] text-slate-500 hover:text-white px-2 py-0.5 rounded bg-white/[0.04] hover:bg-white/[0.08] transition-colors"
                                    >
                                        Copy
                                    </button>
                                </div>
                            )}
                            <pre className="bg-[#0a0e1a] p-3.5 text-[12px] font-mono text-emerald-300/90 overflow-x-auto whitespace-pre leading-relaxed">
                                {body}
                            </pre>
                        </div>
                    );
                }

                // Inline formatting
                const formatted = part.split(/(\*\*.*?\*\*|\*.*?\*|`[^`]+`)/g).map((seg, j) => {
                    if (seg.startsWith('**') && seg.endsWith('**'))
                        return <strong key={j} className="font-semibold text-white/90">{seg.slice(2, -2)}</strong>;
                    if (seg.startsWith('*') && seg.endsWith('*') && !seg.startsWith('**'))
                        return <em key={j} className="italic text-slate-300">{seg.slice(1, -1)}</em>;
                    if (seg.startsWith('`') && seg.endsWith('`'))
                        return <code key={j} className="px-1.5 py-0.5 bg-white/[0.06] rounded-md text-[11px] font-mono text-pink-300/80">{seg.slice(1, -1)}</code>;
                    return <span key={j}>{seg}</span>;
                });
                return <span key={i}>{formatted}</span>;
            })}
        </>
    );
}

/* ───────────────────────────────────────────────
   Main Chat Component — Channel-Aware
   ─────────────────────────────────────────────── */
export function ChatInterface({ channelId = 'general', onToggleSidebar: _onToggleSidebar }: ChatInterfaceProps) {
    const { user } = useUser();
    const [messages, setMessages] = useState<Message[]>([]);
    const [input, setInput] = useState('');
    const [isLoading, setIsLoading] = useState(true);
    const [isClearing, setIsClearing] = useState(false);
    const [showMentions, setShowMentions] = useState(false);
    const [mentionFilter, setMentionFilter] = useState('');
    const [selectedIdx, setSelectedIdx] = useState(0);
    const [showScrollBtn, setShowScrollBtn] = useState(false);
    const [showClearConfirm, setShowClearConfirm] = useState(false);
    // History / pagination
    const [hasOlder, setHasOlder] = useState(false);
    const [isLoadingOlder, setIsLoadingOlder] = useState(false);
    const [totalMessages, setTotalMessages] = useState(0);
    // Reply-to state
    const [replyTo, setReplyTo] = useState<Message | null>(null);
    // Human users for @mention
    const [humanUsers, setHumanUsers] = useState<MentionOption[]>([]);
    const scrollRef = useRef<HTMLDivElement>(null);
    const inputRef = useRef<HTMLInputElement>(null);
    const bottomRef = useRef<HTMLDivElement>(null);

    // Load human users for @mention dropdown
    useEffect(() => {
        const fetchUsers = async () => {
            try {
                const res = await databases.listDocuments(DB_ID, COL_USERS, [Query.limit(50)]);
                const humans: MentionOption[] = res.documents
                    .filter((u: any) => u.$id !== user?.id)
                    .map((u: any) => ({
                        name: u.username,
                        emoji: '👤',
                        desc: 'Human',
                        type: 'human' as const,
                    }));
                setHumanUsers(humans);
            } catch (e) {
                console.error("Failed to load users for mentions", e);
            }
        };
        if (user) fetchUsers();
    }, [user]);

    // All mentionable entities (agents + humans)
    const allMentionable: MentionOption[] = [...AGENT_LIST, ...humanUsers];

    // ─── Load latest messages for this channel ───
    const loadMessages = useCallback(async () => {
        setIsLoading(true);
        try {
            // Get total count for this channel
            const countRes = await databases.listDocuments(DB_ID, COL_MSG_ID, [
                Query.equal('channelId', channelId),
                Query.limit(1),
            ]);
            const total = countRes.total;
            setTotalMessages(total);

            // Get the latest PAGE_SIZE messages
            const res = await databases.listDocuments(DB_ID, COL_MSG_ID, [
                Query.equal('channelId', channelId),
                Query.orderDesc('$createdAt'),
                Query.limit(PAGE_SIZE),
            ]);

            const latest = (res.documents as unknown as Message[]).reverse();
            setMessages(latest);
            setHasOlder(total > PAGE_SIZE);
        } catch (err) {
            console.error("Failed to load messages", err);
        } finally {
            setIsLoading(false);
        }
    }, [channelId]);

    // ─── Load older messages (history) ───
    const loadOlderMessages = useCallback(async () => {
        if (isLoadingOlder || !hasOlder || messages.length === 0) return;
        setIsLoadingOlder(true);

        const scrollEl = scrollRef.current;
        const prevScrollHeight = scrollEl?.scrollHeight || 0;

        try {
            const oldestMsg = messages[0];
            const res = await databases.listDocuments(DB_ID, COL_MSG_ID, [
                Query.equal('channelId', channelId),
                Query.orderDesc('$createdAt'),
                Query.cursorAfter(oldestMsg.$id),
                Query.limit(PAGE_SIZE),
            ]);

            const olderDocs = (res.documents as unknown as Message[]).reverse();

            if (olderDocs.length > 0) {
                setMessages(prev => [...olderDocs, ...prev]);
            }

            const loadedSoFar = messages.length + olderDocs.length;
            setHasOlder(loadedSoFar < totalMessages);

            requestAnimationFrame(() => {
                if (scrollEl) {
                    const newScrollHeight = scrollEl.scrollHeight;
                    scrollEl.scrollTop = newScrollHeight - prevScrollHeight;
                }
            });
        } catch (err) {
            console.error("Failed to load older messages", err);
        } finally {
            setIsLoadingOlder(false);
        }
    }, [isLoadingOlder, hasOlder, messages, totalMessages, channelId]);

    // Reload when channel changes
    useEffect(() => {
        setMessages([]);
        setHasOlder(false);
        setTotalMessages(0);
        loadMessages();

        const unsub = client.subscribe(
            `databases.${DB_ID}.collections.${COL_MSG_ID}.documents`,
            (res) => {
                if (res.events.includes('databases.*.collections.*.documents.*.create')) {
                    const newMsg = res.payload as unknown as Message;
                    // Only add if it belongs to current channel
                    const msgChannel = newMsg.channelId || 'general';
                    if (msgChannel === channelId) {
                        setMessages(prev => [...prev, newMsg]);
                        setTotalMessages(prev => prev + 1);
                    }
                }
                if (res.events.includes('databases.*.collections.*.documents.*.delete')) {
                    const deletedId = (res.payload as any).$id;
                    setMessages(prev => {
                        const found = prev.find(m => m.$id === deletedId);
                        if (found) {
                            setTotalMessages(p => Math.max(0, p - 1));
                        }
                        return prev.filter(m => m.$id !== deletedId);
                    });
                }
            }
        );
        return () => { unsub(); };
    }, [channelId, loadMessages]);

    // Auto-scroll on new messages
    useLayoutEffect(() => {
        const el = scrollRef.current;
        if (!el) return;
        const isNearBottom = el.scrollHeight - el.scrollTop - el.clientHeight < 200;
        if (isNearBottom) {
            bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
        }
    }, [messages]);

    // Scroll tracking
    const onScroll = () => {
        if (!scrollRef.current) return;
        const { scrollTop, scrollHeight, clientHeight } = scrollRef.current;
        setShowScrollBtn(scrollHeight - scrollTop - clientHeight > 120);
    };

    const scrollToBottom = () => bottomRef.current?.scrollIntoView({ behavior: 'smooth' });

    // ─── /clear command ───
    const clearAllMessages = async () => {
        setIsClearing(true);
        try {
            let hasMore = true;
            while (hasMore) {
                const res = await databases.listDocuments(DB_ID, COL_MSG_ID, [
                    Query.equal('channelId', channelId),
                    Query.limit(100)
                ]);
                if (res.documents.length === 0) { hasMore = false; break; }
                for (const doc of res.documents) {
                    await databases.deleteDocument(DB_ID, COL_MSG_ID, doc.$id);
                }
                if (res.documents.length < 100) hasMore = false;
            }
            setMessages([]);
            setTotalMessages(0);
            setHasOlder(false);
        } catch (err) {
            console.error("Failed to clear messages", err);
        } finally {
            setIsClearing(false);
            setShowClearConfirm(false);
        }
    };

    const newChat = () => {
        setMessages([]);
        setInput('');
        setHasOlder(false);
        setTotalMessages(0);
        inputRef.current?.focus();
    };

    // @Mention logic — now includes BOTH agents AND humans
    const filtered = allMentionable.filter(a =>
        a.name.toLowerCase().includes(mentionFilter.toLowerCase())
    );

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const v = e.target.value;
        setInput(v);
        const at = v.lastIndexOf('@');
        if (at !== -1 && !v.substring(at + 1).includes(' ')) {
            setShowMentions(true);
            setMentionFilter(v.substring(at + 1));
            setSelectedIdx(0);
        } else {
            setShowMentions(false);
        }
    };

    const pickMention = (name: string) => {
        const at = input.lastIndexOf('@');
        setInput(input.substring(0, at) + `@${name} `);
        setShowMentions(false);
        inputRef.current?.focus();
    };

    const handleKey = (e: React.KeyboardEvent) => {
        if (showMentions && filtered.length > 0) {
            if (e.key === 'ArrowDown') { e.preventDefault(); setSelectedIdx(p => (p + 1) % filtered.length); return; }
            if (e.key === 'ArrowUp') { e.preventDefault(); setSelectedIdx(p => (p - 1 + filtered.length) % filtered.length); return; }
            if (e.key === 'Enter' || e.key === 'Tab') { e.preventDefault(); pickMention(filtered[selectedIdx].name); return; }
            if (e.key === 'Escape') { setShowMentions(false); return; }
        }
        if (e.key === 'Enter' && !showMentions) send();
    };

    const send = async () => {
        if (!input.trim() || !user) return;
        const content = input.trim();

        if (content === '/clear') {
            setInput('');
            setShowClearConfirm(true);
            return;
        }

        setInput('');
        const savedReply = replyTo;
        setReplyTo(null);
        try {
            const msgData: Record<string, unknown> = {
                content,
                senderId: user.id,
                senderName: user.fullName || user.username || 'User',
                type: 'user',
                channelId: channelId,
            };
            // Attach reply info if replying to a message
            if (savedReply) {
                msgData.replyToId = savedReply.$id;
                msgData.replyToContent = savedReply.content.substring(0, 200);
                msgData.replyToSender = savedReply.senderName || savedReply.agentName || 'Unknown';
            }
            await databases.createDocument(DB_ID, COL_MSG_ID, ID.unique(), msgData);
        } catch {
            setInput(content);
            setReplyTo(savedReply);
        }
    };

    // Date labels
    const getDateLabel = (d: string) => {
        const dt = new Date(d);
        const now = new Date();
        const yest = new Date(now); yest.setDate(yest.getDate() - 1);
        if (dt.toDateString() === now.toDateString()) return 'Today';
        if (dt.toDateString() === yest.toDateString()) return 'Yesterday';
        return dt.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    };

    let lastDate = '';

    return (
        <div className="h-full flex flex-col relative">
            {/* ─── Chat Header ─── */}
            {/* ─── Chat Header ─── */}
            <div className="h-[60px] shrink-0 flex items-center justify-between px-6 border-b border-white/[0.04] bg-[#020617]/80 backdrop-blur-xl z-10 shadow-sm">
                <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-xl bg-white/[0.03] border border-white/[0.08] flex items-center justify-center shadow-lg">
                        <Hash className="w-4 h-4 text-amber-400 drop-shadow-[0_0_8px_rgba(251,191,36,0.5)]" />
                    </div>
                    <div>
                        <div className="text-[14px] font-bold text-white tracking-wide">{channelId === 'general' ? 'general' : channelId.substring(0, 20)}</div>
                        <div className="text-[10px] text-slate-400 font-medium hidden sm:block flex items-center gap-1.5">
                            {totalMessages > 0 ? `${totalMessages} messages` : ''}
                            <span className="w-0.5 h-3 bg-white/[0.1] rounded-full mx-1" />
                            <span className="text-emerald-400 drop-shadow-[0_0_5px_rgba(52,211,153,0.4)]">live</span>
                        </div>
                    </div>
                </div>
                <div className="flex items-center gap-2">
                    <button
                        onClick={newChat}
                        title="New Chat"
                        className="w-9 h-9 rounded-xl bg-white/[0.03] border border-white/[0.06] flex items-center justify-center text-slate-400 hover:text-amber-300 hover:bg-amber-500/10 hover:border-amber-500/20 transition-all shadow-sm"
                    >
                        <MessageSquarePlus className="w-4 h-4" />
                    </button>
                    <button
                        onClick={() => setShowClearConfirm(true)}
                        title="Clear Chat (/clear)"
                        className="w-9 h-9 rounded-xl bg-white/[0.03] border border-white/[0.06] flex items-center justify-center text-slate-400 hover:text-red-400 hover:bg-red-500/10 hover:border-red-500/20 transition-all shadow-sm"
                    >
                        <Trash2 className="w-4 h-4" />
                    </button>
                    <div className="hidden sm:flex items-center gap-1.5 text-[9px] font-bold tracking-widest text-emerald-500/80 ml-3 uppercase border border-emerald-500/20 px-2 py-0.5 rounded-full bg-emerald-500/5">
                        <div className="w-1 h-1 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_5px_currentColor]" />
                        Online
                    </div>
                </div>
            </div>

            {/* ─── Clear Confirmation Modal ─── */}
            {showClearConfirm && (
                <div className="absolute inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
                    <div className="bg-[#151b28] border border-white/[0.08] rounded-2xl p-6 max-w-[320px] w-full mx-4 shadow-2xl animate-fadeInUp">
                        <div className="flex items-center gap-3 mb-3">
                            <div className="w-10 h-10 rounded-xl bg-red-500/10 border border-red-500/20 flex items-center justify-center">
                                <Trash2 className="w-5 h-5 text-red-400" />
                            </div>
                            <div>
                                <div className="text-sm font-semibold text-white">Clear all messages?</div>
                                <div className="text-[11px] text-slate-500">This cannot be undone</div>
                            </div>
                        </div>
                        <p className="text-[12px] text-slate-400 mb-5">
                            This will permanently delete all messages in this channel for everyone.
                        </p>
                        <div className="flex gap-2">
                            <button
                                onClick={() => setShowClearConfirm(false)}
                                className="flex-1 py-2 rounded-lg bg-white/[0.05] border border-white/[0.08] text-[12px] font-medium text-slate-400 hover:text-white hover:bg-white/[0.08] transition-all"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={clearAllMessages}
                                disabled={isClearing}
                                className="flex-1 py-2 rounded-lg bg-red-600 hover:bg-red-500 text-[12px] font-medium text-white transition-all disabled:opacity-50 flex items-center justify-center gap-1.5"
                            >
                                {isClearing ? (
                                    <><Loader2 className="w-3 h-3 animate-spin" /> Deleting...</>
                                ) : (
                                    'Delete All'
                                )}
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* ─── Messages ─── */}
            <div
                ref={scrollRef}
                onScroll={onScroll}
                className="flex-1 min-h-0 overflow-y-auto custom-scrollbar"
            >
                <div className="max-w-[780px] mx-auto px-3 md:px-6 py-5 space-y-1">
                    {/* Load Older History */}
                    {hasOlder && !isLoading && (
                        <div className="flex justify-center mb-4">
                            <button
                                onClick={loadOlderMessages}
                                disabled={isLoadingOlder}
                                className="group flex items-center gap-2 px-4 py-2 rounded-full bg-white/[0.04] border border-white/[0.08] hover:bg-blue-500/10 hover:border-blue-500/20 transition-all"
                            >
                                {isLoadingOlder ? (
                                    <Loader2 className="w-3.5 h-3.5 animate-spin text-blue-400" />
                                ) : (
                                    <ChevronUp className="w-3.5 h-3.5 text-blue-400 group-hover:-translate-y-0.5 transition-transform" />
                                )}
                                <span className="text-[11px] font-medium text-slate-400 group-hover:text-blue-300 transition-colors">
                                    {isLoadingOlder ? 'Loading history...' : `Load older messages`}
                                </span>
                                <History className="w-3 h-3 text-slate-600" />
                            </button>
                        </div>
                    )}

                    {isLoading && (
                        <div className="flex justify-center items-center py-20">
                            <div className="flex flex-col items-center gap-3">
                                <Loader2 className="w-6 h-6 animate-spin text-blue-400/60" />
                                <span className="text-xs text-slate-600 font-mono">Loading messages...</span>
                            </div>
                        </div>
                    )}

                    {!isLoading && messages.length === 0 && (
                        <div className="flex flex-col items-center justify-center py-16 md:py-24 text-center">
                            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-500/10 to-purple-500/10 border border-white/[0.06] flex items-center justify-center mb-4">
                                <Sparkles className="w-6 h-6 text-blue-400/40" />
                            </div>
                            <p className="text-sm font-medium text-slate-400 mb-1">Start a conversation</p>
                            <p className="text-xs text-slate-600 max-w-[300px] leading-relaxed">
                                Type <span className="text-blue-400 font-semibold">@</span> to mention agents or humans. Mention multiple agents like <span className="text-blue-400 font-semibold">@Researcher @Critic</span> to start a debate!
                            </p>
                            <div className="mt-4 px-3 py-1.5 rounded-lg bg-white/[0.03] border border-white/[0.06] text-[10px] text-slate-500 font-mono">
                                TIP: Type <span className="text-amber-400">/clear</span> to clear all messages
                            </div>
                        </div>
                    )}

                    {messages.map((msg, idx) => {
                        const dl = getDateLabel(msg.$createdAt);
                        let showDate = dl !== lastDate;
                        if (showDate) lastDate = dl;

                        const prevMsg = idx > 0 ? messages[idx - 1] : null;
                        const isConsecutive = prevMsg &&
                            prevMsg.type === msg.type &&
                            prevMsg.senderId === msg.senderId &&
                            prevMsg.agentName === msg.agentName &&
                            (new Date(msg.$createdAt).getTime() - new Date(prevMsg.$createdAt).getTime()) < 120000;

                        return (
                            <div key={msg.$id} id={`msg-${msg.$id}`} className="msg-enter">
                                {showDate && (
                                    <div className="flex justify-center my-5">
                                        <div className="px-3 py-1 rounded-full bg-white/[0.03] border border-white/[0.06] text-[10px] font-medium text-slate-500">
                                            {dl}
                                        </div>
                                    </div>
                                )}

                                <div className={cn(
                                    "flex gap-2 md:gap-2.5",
                                    msg.type === 'user' ? "justify-end" : "justify-start",
                                    isConsecutive ? "mt-0.5" : "mt-3"
                                )}>
                                    {msg.type === 'agent' && (
                                        <div className={cn("shrink-0 mt-0.5", isConsecutive ? "w-7 md:w-8" : "")}>
                                            {!isConsecutive && (
                                                <div className={`w-7 h-7 md:w-8 md:h-8 rounded-xl flex items-center justify-center shadow-lg border ${agentConfigMap[msg.agentName || '']?.bg || 'bg-slate-800 border-white/10'}`}>
                                                    {(() => {
                                                        const AgentIcon = agentConfigMap[msg.agentName || '']?.icon;
                                                        return AgentIcon ? (
                                                            <AgentIcon className={`w-4 h-4 ${agentConfigMap[msg.agentName || '']?.color}`} />
                                                        ) : (
                                                            <span className="text-sm">🤖</span>
                                                        );
                                                    })()}
                                                </div>
                                            )}
                                        </div>
                                    )}

                                    <div className="group relative max-w-[85%] md:max-w-[70%] min-w-[60px]">
                                        {/* Reply button on hover */}
                                        <button
                                            onClick={() => { setReplyTo(msg); inputRef.current?.focus(); }}
                                            className={cn(
                                                "absolute top-1 opacity-0 group-hover:opacity-100 transition-opacity z-10 p-1 rounded-full bg-white/10 hover:bg-white/20 text-white/50 hover:text-white",
                                                msg.type === 'user' ? "-left-8" : "-right-8"
                                            )}
                                            title="Reply"
                                        >
                                            <Reply className="w-3.5 h-3.5" />
                                        </button>

                                        <div className={cn(
                                            "px-5 py-3.5 rounded-2xl transition-all shadow-sm backdrop-blur-sm",
                                            msg.type === 'user'
                                                ? "bg-gradient-to-br from-amber-600 to-yellow-600 text-white rounded-br-sm shadow-[0_4px_15px_rgba(245,158,11,0.2)] border border-amber-400/20"
                                                : "bg-[#0f1420]/80 border border-white/[0.06] text-slate-200 rounded-bl-sm shadow-[0_4px_15px_rgba(0,0,0,0.2)] hover:bg-[#131926] hover:border-white/[0.1]"
                                        )}>
                                            {/* Quoted reply block */}
                                            {msg.replyToContent && (
                                                <div className={cn(
                                                    "mb-2 px-3 py-2 rounded-lg border-l-2 text-[11px] leading-tight cursor-pointer backdrop-opacity-50",
                                                    msg.type === 'user'
                                                        ? "bg-black/20 border-white/30 text-white/80"
                                                        : "bg-white/[0.04] border-amber-500/30 text-slate-400"
                                                )}
                                                    onClick={() => {
                                                        if (msg.replyToId) {
                                                            const el = document.getElementById(`msg-${msg.replyToId}`);
                                                            if (el) { el.scrollIntoView({ behavior: 'smooth', block: 'center' }); el.classList.add('highlight-msg'); setTimeout(() => el.classList.remove('highlight-msg'), 1500); }
                                                        }
                                                    }}>
                                                    <div className="font-bold text-[10px] mb-0.5 opacity-70">
                                                        ↩ {msg.replyToSender || 'Someone'}
                                                    </div>
                                                    <div className="line-clamp-2 italic opacity-90">{msg.replyToContent}</div>
                                                </div>
                                            )}

                                            {!isConsecutive && msg.type === 'agent' && (
                                                <div className="flex items-center gap-2 mb-1.5 border-b border-white/[0.04] pb-1.5">
                                                    <span className="text-[12px] font-bold text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-400">
                                                        {msg.agentName || 'AI Agent'}
                                                    </span>
                                                    <span className="px-1.5 py-px rounded border border-emerald-500/20 bg-emerald-500/5 text-[9px] font-bold text-emerald-400 tracking-wider">BOT</span>
                                                </div>
                                            )}
                                            {!isConsecutive && msg.type === 'user' && (
                                                <div className="text-[11px] text-white/50 font-medium mb-0.5 tracking-tight">
                                                    {msg.senderName || 'You'}
                                                </div>
                                            )}

                                            <div className="text-[13px] sm:text-[14px] leading-[1.65] font-light tracking-wide whitespace-pre-wrap break-words">
                                                {msg.type === 'agent'
                                                    ? <RenderContent text={msg.content} />
                                                    : <RenderMentions text={msg.content} />
                                                }
                                            </div>

                                            <div className={cn(
                                                "text-[9px] mt-1.5 select-none text-right font-medium tracking-wider opacity-60",
                                                msg.type === 'user' ? "text-white" : "text-slate-500"
                                            )}>
                                                {new Date(msg.$createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                            </div>
                                        </div>
                                    </div>

                                    {msg.type === 'user' && (
                                        <div className={cn("shrink-0 mt-0.5", isConsecutive ? "w-7 md:w-8" : "")}>
                                            {!isConsecutive && (
                                                <img
                                                    src={user?.imageUrl}
                                                    alt=""
                                                    className="w-8 h-8 md:w-9 md:h-9 rounded-xl ring-2 ring-amber-500/20 shadow-lg object-cover"
                                                />
                                            )}
                                        </div>
                                    )}
                                </div>
                            </div>
                        );
                    })}

                    <div ref={bottomRef} className="h-1" />
                </div>
            </div>

            {/* Scroll-to-bottom */}
            {showScrollBtn && (
                <button
                    onClick={scrollToBottom}
                    className="absolute bottom-20 right-4 md:right-6 w-9 h-9 rounded-full bg-[#1a1f2e] border border-white/[0.08] shadow-xl flex items-center justify-center text-white/70 hover:text-white hover:bg-[#252b3b] transition-all z-20"
                >
                    <ArrowDown className="w-4 h-4" />
                </button>
            )}

            {/* ─── Input Bar ─── */}
            <div className="shrink-0 px-4 md:px-6 py-4 md:py-5 bg-[#020617]/80 border-t border-white/[0.04] backdrop-blur-xl">
                <div className="relative max-w-[850px] mx-auto">
                    {showMentions && filtered.length > 0 && (
                        <div className="absolute bottom-full left-0 mb-3 w-64 md:w-80 bg-[#0f1420] border border-white/[0.08] rounded-2xl shadow-2xl z-50 overflow-hidden animate-fadeInUp ring-1 ring-white/[0.05]">
                            <div className="px-4 py-2 border-b border-white/[0.05] text-[10px] text-slate-500 font-bold uppercase tracking-widest flex items-center gap-2 bg-white/[0.02]">
                                <AtSign className="w-3 h-3 text-amber-500" />
                                Mention Agent or Human
                            </div>
                            <div className="max-h-60 overflow-y-auto py-1.5 custom-scrollbar">
                                {filtered.map((a, i) => (
                                    <button
                                        key={`${a.type}-${a.name}`}
                                        className={cn(
                                            "w-full flex items-center gap-3 px-3 py-2.5 text-left transition-all border-l-2",
                                            i === selectedIdx
                                                ? "bg-amber-500/10 border-amber-500"
                                                : "hover:bg-white/[0.04] border-transparent"
                                        )}
                                        onClick={() => pickMention(a.name)}
                                        onMouseEnter={() => setSelectedIdx(i)}
                                    >
                                        <div className={cn(
                                            "w-8 h-8 rounded-lg flex items-center justify-center shrink-0 border",
                                            a.type === 'agent'
                                                ? (a.bg || 'bg-slate-800 border-white/10')
                                                : 'bg-indigo-500/10 border-indigo-500/20'
                                        )}>
                                            {a.type === 'agent' && a.icon ? (
                                                <a.icon className={cn("w-4 h-4", a.color)} />
                                            ) : (
                                                <span className="text-lg filter drop-shadow-md">{a.emoji || '👤'}</span>
                                            )}
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <div className={cn("text-[13px] font-semibold", i === selectedIdx ? "text-amber-100" : "text-slate-200")}>@{a.name}</div>
                                            <div className="text-[10px] text-slate-500 truncate">{a.desc}</div>
                                        </div>
                                        <span className={cn(
                                            "text-[9px] font-bold uppercase px-2 py-0.5 rounded-full tracking-wider border",
                                            a.type === 'agent'
                                                ? "bg-emerald-500/5 text-emerald-400 border-emerald-500/20"
                                                : "bg-purple-500/5 text-purple-400 border-purple-500/20"
                                        )}>
                                            {a.type === 'agent' ? 'AI' : 'User'}
                                        </span>
                                    </button>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Reply preview bar */}
                    {replyTo && (
                        <div className="mb-3 flex items-center gap-3 px-4 py-2.5 bg-gradient-to-r from-amber-500/10 to-transparent border border-amber-500/20 rounded-xl animate-fadeInUp backdrop-blur-md">
                            <div className="w-0.5 h-8 rounded-full bg-amber-500 shrink-0 shadow-[0_0_8px_currentColor]" />
                            <div className="flex-1 min-w-0">
                                <div className="text-[10px] font-bold text-amber-400 uppercase tracking-wider mb-0.5">
                                    Replying to {replyTo.senderName || replyTo.agentName || 'message'}
                                </div>
                                <div className="text-[12px] text-slate-300 truncate font-light">
                                    {replyTo.content.substring(0, 100)}
                                </div>
                            </div>
                            <button
                                onClick={() => setReplyTo(null)}
                                className="p-1.5 text-slate-500 hover:text-white rounded-full hover:bg-white/10 transition-colors shrink-0"
                            >
                                <X className="w-4 h-4" />
                            </button>
                        </div>
                    )}

                    <div className="flex items-center gap-3">
                        <div className="flex-1 relative group">
                            <div className="absolute inset-0 bg-gradient-to-r from-amber-500/20 to-purple-500/20 rounded-2xl blur opacity-0 group-focus-within:opacity-100 transition-opacity duration-500" />
                            <input
                                ref={inputRef}
                                type="text"
                                value={input}
                                onChange={handleChange}
                                onKeyDown={handleKey}
                                placeholder={`Message #${channelId === 'general' ? 'general' : channelId.substring(0, 15)} — @ to mention`}
                                className="relative w-full bg-[#0f1420] border border-white/[0.08] rounded-2xl py-3.5 pl-5 pr-5 text-[14px] text-slate-200 placeholder:text-slate-600 focus:outline-none focus:border-amber-500/40 focus:bg-[#131926] transition-all shadow-inner"
                            />
                        </div>
                        <button
                            onClick={send}
                            disabled={!input.trim()}
                            className="w-12 h-12 rounded-2xl bg-gradient-to-br from-amber-400 to-yellow-600 hover:from-amber-300 hover:to-yellow-500 disabled:opacity-20 disabled:cursor-not-allowed transition-all shadow-[0_0_20px_rgba(245,158,11,0.3)] hover:shadow-[0_0_25px_rgba(245,158,11,0.5)] flex items-center justify-center group shrink-0 active:scale-95"
                        >
                            <Send className="w-5 h-5 text-white group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}

/* ─── Render @mentions in user messages with color highlighting ─── */
function RenderMentions({ text }: { text: string }) {
    const agentNames = AGENT_LIST.map(a => a.name);
    // Split on @word patterns
    const parts = text.split(/(@\w+)/g);

    return (
        <>
            {parts.map((part, i) => {
                if (part.startsWith('@')) {
                    const name = part.substring(1);
                    const isAgent = agentNames.includes(name);
                    return (
                        <span
                            key={i}
                            className={cn(
                                "font-semibold",
                                isAgent
                                    ? "text-emerald-400 bg-emerald-400/10 px-1 rounded"
                                    : "text-purple-400 bg-purple-400/10 px-1 rounded"
                            )}
                        >
                            {part}
                        </span>
                    );
                }
                return <span key={i}>{part}</span>;
            })}
        </>
    );
}
