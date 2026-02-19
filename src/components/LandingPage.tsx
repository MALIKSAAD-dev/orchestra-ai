import { SignIn, SignUp } from "@clerk/clerk-react";
import { useState } from "react";
import {
    Bot, Terminal, Zap, Shield, ArrowRight, Sparkles,
    BrainCircuit, Users, MessageSquare, Microscope,
    Code2, BarChart3, Target, ChefHat, Film, Laugh,
    Dumbbell, BookOpen, Lightbulb, Mail, MapPin, Github,
    Linkedin, Twitter, Globe, Crown, Rocket, Star, ChevronRight
} from "lucide-react";

// ─── Agent Showcase Data ────────────────────────────────
const AGENTS_SHOWCASE = [
    { name: "Researcher", icon: Microscope, color: "text-cyan-400", bg: "bg-cyan-500/10 border-cyan-500/20", desc: "Deep research & analysis" },
    { name: "Coder", icon: Code2, color: "text-emerald-400", bg: "bg-emerald-500/10 border-emerald-500/20", desc: "Clean, production-ready code" },
    { name: "Analyst", icon: BarChart3, color: "text-violet-400", bg: "bg-violet-500/10 border-violet-500/20", desc: "Data-driven insights" },
    { name: "Critic", icon: Target, color: "text-rose-400", bg: "bg-rose-500/10 border-rose-500/20", desc: "Honest, constructive reviews" },
    { name: "Chef", icon: ChefHat, color: "text-orange-400", bg: "bg-orange-500/10 border-orange-500/20", desc: "World-class recipes" },
    { name: "MovieBuff", icon: Film, color: "text-pink-400", bg: "bg-pink-500/10 border-pink-500/20", desc: "Perfect recommendations" },
    { name: "Comedian", icon: Laugh, color: "text-yellow-400", bg: "bg-yellow-500/10 border-yellow-500/20", desc: "Witty humor on demand" },
    { name: "FitCoach", icon: Dumbbell, color: "text-lime-400", bg: "bg-lime-500/10 border-lime-500/20", desc: "Custom fitness plans" },
    { name: "Storyteller", icon: BookOpen, color: "text-indigo-400", bg: "bg-indigo-500/10 border-indigo-500/20", desc: "Captivating narratives" },
    { name: "Advisor", icon: Lightbulb, color: "text-amber-400", bg: "bg-amber-500/10 border-amber-500/20", desc: "Life & career guidance" },
];

export function LandingPage() {
    const [authMode, setAuthMode] = useState<'none' | 'signin' | 'signup'>('none');

    return (
        <div className="min-h-screen relative overflow-x-hidden overflow-y-auto bg-[#020617] font-sans selection:bg-[#FFD700]/30">
            {/* ─── Animated Background ─── */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden">
                <div className="absolute top-[-10%] left-[-10%] w-[1000px] h-[1000px] bg-[#FFD700]/5 rounded-full blur-[120px] animate-pulse" style={{ animationDuration: '8s' }} />
                <div className="absolute bottom-[-10%] right-[-10%] w-[800px] h-[800px] bg-[#FFD700]/5 rounded-full blur-[120px] animate-pulse" style={{ animationDuration: '12s', animationDelay: '2s' }} />
                <div className="absolute top-[40%] left-[50%] w-[600px] h-[600px] bg-cyan-500/3 rounded-full blur-[100px] animate-pulse" style={{ animationDuration: '10s', animationDelay: '4s' }} />
                <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.03] mix-blend-overlay"></div>
            </div>

            {/* ═══════════════════════════════════════════════════════════
                 NAVIGATION
                 ═══════════════════════════════════════════════════════════ */}
            <nav className="sticky top-0 z-50 backdrop-blur-xl bg-[#020617]/70 border-b border-white/[0.04]">
                <div className="flex items-center justify-between px-6 py-4 md:px-12 max-w-7xl mx-auto">
                    <div className="flex items-center gap-3 group cursor-pointer">
                        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#FFD700] to-[#B8860B] p-[1px] shadow-[0_0_20px_rgba(255,215,0,0.2)] group-hover:shadow-[0_0_30px_rgba(255,215,0,0.4)] transition-all duration-500">
                            <div className="w-full h-full rounded-xl bg-[#020617] flex items-center justify-center overflow-hidden relative">
                                <div className="absolute inset-0 bg-gradient-to-br from-[#FFD700]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                                <div className="relative w-full h-full flex items-center justify-center transform group-hover:scale-110 transition-transform duration-500">
                                    <div className="absolute w-[2px] h-6 bg-[#FFD700] rounded-full transform rotate-45 origin-center shadow-[0_0_10px_#FFD700] group-hover:rotate-[55deg] transition-transform duration-500" />
                                    <div className="absolute w-6 h-[1px] bg-[#FFD700]/50 rounded-full top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 blur-[1px]" />
                                </div>
                            </div>
                        </div>
                        <span className="text-xl font-serif tracking-tight text-white/90 group-hover:text-white transition-colors">
                            Orchestra <span className="text-[#FFD700]">AI</span>
                        </span>
                    </div>

                    <div className="hidden md:flex items-center gap-8">
                        {['Platform', 'Solutions', 'Agents', 'Founder', 'Contact'].map((item) => (
                            <a key={item} href={`#${item.toLowerCase()}`} className="text-sm font-medium text-white/60 hover:text-[#FFD700] transition-colors relative group">
                                {item}
                                <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-[#FFD700] transition-all group-hover:w-full" />
                            </a>
                        ))}
                        <button
                            onClick={() => setAuthMode('signin')}
                            className="px-5 py-2 text-sm font-medium text-[#FFD700] border border-[#FFD700]/30 rounded-lg hover:bg-[#FFD700]/10 transition-all"
                        >
                            Login
                        </button>
                        <button
                            onClick={() => setAuthMode('signup')}
                            className="px-5 py-2 text-sm font-medium bg-[#FFD700] text-black rounded-lg hover:bg-[#B8860B] hover:shadow-[0_0_20px_rgba(255,215,0,0.3)] transition-all"
                        >
                            Get Access
                        </button>
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        onClick={() => setAuthMode('signin')}
                        className="md:hidden px-4 py-2 text-sm font-medium bg-[#FFD700] text-black rounded-lg"
                    >
                        Login
                    </button>
                </div>
            </nav>

            {/* ═══════════════════════════════════════════════════════════
                 HERO SECTION
                 ═══════════════════════════════════════════════════════════ */}
            <main className="relative z-10 flex flex-col items-center justify-center pt-24 pb-32 px-4 text-center max-w-5xl mx-auto">
                <div className="mb-8 animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
                    <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#FFD700]/10 border border-[#FFD700]/20 text-[#FFD700] text-xs font-medium tracking-wide uppercase shadow-[0_0_15px_rgba(255,215,0,0.1)]">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#FFD700] animate-pulse" />
                        System Operational · 10 Agents Online
                    </div>
                </div>

                <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif tracking-tight text-white mb-8 leading-[1.1] animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
                    Orchestrate <br className="hidden md:block" />
                    <span className="text-[#FFD700] drop-shadow-[0_0_15px_rgba(255,215,0,0.5)] animate-pulse-slow">
                        Intelligence.
                    </span>
                </h1>

                <p className="text-lg md:text-xl text-white/50 max-w-2xl mb-12 leading-relaxed animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
                    Where Autonomous Expertise Meets Unified Execution.
                    <br />
                    Deploy a coordinated fleet of AI agents with shared situational awareness.
                </p>

                <div className="flex flex-col sm:flex-row items-center gap-4 animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
                    <button
                        onClick={() => setAuthMode('signup')}
                        className="group relative px-8 py-4 bg-[#FFD700] text-black text-sm font-semibold rounded-xl hover:bg-[#FDB931] hover:scale-[1.02] hover:shadow-[0_0_30px_rgba(255,215,0,0.4)] transition-all duration-300 w-full sm:w-auto overflow-hidden"
                    >
                        <span className="relative z-10 flex items-center justify-center gap-2">
                            Deploy Your Fleet
                            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </span>
                        <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
                    </button>

                    <a href="#platform" className="group px-8 py-4 bg-white/5 text-white text-sm font-medium border border-white/10 rounded-xl hover:bg-white/10 hover:border-white/20 transition-all w-full sm:w-auto flex items-center justify-center gap-2">
                        Explore Platform
                        <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </a>
                </div>

                {/* Floating Stats */}
                <div className="mt-20 grid grid-cols-3 gap-8 md:gap-16 animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
                    {[
                        { value: "10", label: "AI Agents" },
                        { value: "<50ms", label: "Response Latency" },
                        { value: "∞", label: "Possibilities" },
                    ].map((stat) => (
                        <div key={stat.label} className="text-center">
                            <div className="text-2xl md:text-3xl font-serif text-[#FFD700] mb-1">{stat.value}</div>
                            <div className="text-xs text-white/40 uppercase tracking-wider">{stat.label}</div>
                        </div>
                    ))}
                </div>
            </main>

            {/* ═══════════════════════════════════════════════════════════
                 PLATFORM SECTION
                 ═══════════════════════════════════════════════════════════ */}
            <section id="platform" className="relative z-10 max-w-7xl mx-auto px-6 py-32">
                {/* Section Header */}
                <div className="text-center mb-16">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FFD700]/10 border border-[#FFD700]/20 text-[#FFD700] text-xs font-medium tracking-wider uppercase mb-6">
                        <Terminal className="w-3 h-3" />
                        The Platform
                    </div>
                    <h2 className="text-4xl md:text-5xl font-serif text-white mb-6">
                        Built for the <span className="text-[#FFD700]">Future</span> of AI
                    </h2>
                    <p className="text-white/50 max-w-2xl mx-auto text-lg leading-relaxed">
                        A next-generation multi-agent orchestration system where specialized AI experts collaborate in real-time to solve complex problems.
                    </p>
                </div>

                {/* Bento Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {/* Card 1: Agentic Orchestration (Large) */}
                    <div className="md:col-span-2 group relative p-8 rounded-3xl border border-white/[0.08] bg-[#0A0F1E]/50 backdrop-blur-sm overflow-hidden hover:border-[#FFD700]/30 transition-colors duration-500">
                        <div className="absolute inset-0 bg-gradient-to-br from-[#FFD700]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                        <div className="relative z-10">
                            <div className="w-12 h-12 rounded-2xl bg-[#FFD700]/10 flex items-center justify-center mb-6 text-[#FFD700] shadow-[0_0_20px_rgba(255,215,0,0.1)]">
                                <BrainCircuit className="w-6 h-6" />
                            </div>
                            <h3 className="text-2xl font-serif text-white mb-3">Agentic Orchestration</h3>
                            <p className="text-white/50 leading-relaxed max-w-md">
                                Beyond simple chatbots. Our platform enables intelligent, cross-functional coordination between 10 specialized autonomous agents — each a domain expert.
                            </p>
                        </div>
                        <div className="absolute top-10 right-10 w-32 h-32 bg-[#FFD700]/10 rounded-full blur-[40px] group-hover:bg-[#FFD700]/20 transition-colors" />
                    </div>

                    {/* Card 2: Lightning Fast */}
                    <div className="group relative p-8 rounded-3xl border border-white/[0.08] bg-[#0A0F1E]/50 backdrop-blur-sm overflow-hidden hover:border-[#FFD700]/30 transition-colors duration-500">
                        <div className="absolute inset-0 bg-gradient-to-br from-[#FFD700]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                        <div className="relative z-10">
                            <div className="w-12 h-12 rounded-2xl bg-[#FFD700]/10 flex items-center justify-center mb-6 text-[#FFD700]">
                                <Zap className="w-6 h-6" />
                            </div>
                            <h3 className="text-xl font-serif text-white mb-3">Ultra-Fast Inference</h3>
                            <p className="text-white/50 text-sm leading-relaxed">
                                Optimized for simultaneous multi-agent reasoning with sub-50ms latency using state-of-the-art inference engines.
                            </p>
                        </div>
                    </div>

                    {/* Card 3: Real-Time Sync */}
                    <div className="group relative p-8 rounded-3xl border border-white/[0.08] bg-[#0A0F1E]/50 backdrop-blur-sm overflow-hidden hover:border-[#FFD700]/30 transition-colors duration-500">
                        <div className="absolute inset-0 bg-gradient-to-br from-[#FFD700]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                        <div className="relative z-10">
                            <div className="w-12 h-12 rounded-2xl bg-[#FFD700]/10 flex items-center justify-center mb-6 text-[#FFD700]">
                                <Shield className="w-6 h-6" />
                            </div>
                            <h3 className="text-xl font-serif text-white mb-3">Real-Time Sync</h3>
                            <p className="text-white/50 text-sm leading-relaxed">
                                Powered by WebSocket infrastructure for instant multi-agent debate and collaboration with zero latency.
                            </p>
                        </div>
                    </div>

                    {/* Card 4: Human + AI Collaboration (Large) */}
                    <div className="md:col-span-2 group relative p-8 rounded-3xl border border-white/[0.08] bg-[#0A0F1E]/50 backdrop-blur-sm overflow-hidden hover:border-[#FFD700]/30 transition-colors duration-500">
                        <div className="absolute inset-0 bg-gradient-to-br from-[#FFD700]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                        <div className="relative z-10">
                            <div className="w-12 h-12 rounded-2xl bg-[#FFD700]/10 flex items-center justify-center mb-6 text-[#FFD700]">
                                <Users className="w-6 h-6" />
                            </div>
                            <h3 className="text-2xl font-serif text-white mb-3">Human + AI Collaboration</h3>
                            <p className="text-white/50 leading-relaxed max-w-full">
                                Create channels and groups where humans and AI agents coexist. @mention any agent to bring expert knowledge into your conversation instantly.
                            </p>
                        </div>
                        <div className="absolute bottom-0 right-0 w-[300px] h-[150px] bg-gradient-to-t from-[#FFD700]/5 to-transparent" />
                    </div>
                </div>
            </section>

            {/* ═══════════════════════════════════════════════════════════
                 SOLUTIONS — WHY ORCHESTRA AI IS UNIQUE
                 ═══════════════════════════════════════════════════════════ */}
            <section id="solutions" className="relative z-10 py-32 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#FFD700]/[0.02] to-transparent pointer-events-none" />
                <div className="max-w-7xl mx-auto px-6">
                    <div className="text-center mb-16">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FFD700]/10 border border-[#FFD700]/20 text-[#FFD700] text-xs font-medium tracking-wider uppercase mb-6">
                            <Sparkles className="w-3 h-3" />
                            Why Orchestra AI
                        </div>
                        <h2 className="text-4xl md:text-5xl font-serif text-white mb-6">
                            Not Just Another <span className="text-[#FFD700]">Chatbot</span>
                        </h2>
                        <p className="text-white/50 max-w-2xl mx-auto text-lg leading-relaxed">
                            Most platforms give you one AI. We give you an entire team of specialists that think, debate, and collaborate — just like a real team.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {[
                            {
                                icon: MessageSquare,
                                title: "Multi-Agent Debates",
                                desc: "Mention multiple agents and watch them debate topics from their unique perspectives. Get 360° insights on any question.",
                                highlight: "bg-cyan-500/10 text-cyan-400 border-cyan-500/20"
                            },
                            {
                                icon: BrainCircuit,
                                title: "Shared Context Awareness",
                                desc: "Every agent understands the full conversation history. No repetition, no context loss — seamless collaborative intelligence.",
                                highlight: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20"
                            },
                            {
                                icon: Users,
                                title: "Human–AI Teams",
                                desc: "Group chats where coworkers and AI agents collaborate side by side. Real humans meet real intelligence.",
                                highlight: "bg-violet-500/10 text-violet-400 border-violet-500/20"
                            },
                            {
                                icon: Zap,
                                title: "Instant @Mention System",
                                desc: "Type @ and pick your expert. Need code? @Coder. Need data insights? @Analyst. Instant, targeted expertise.",
                                highlight: "bg-amber-500/10 text-amber-400 border-amber-500/20"
                            },
                            {
                                icon: Shield,
                                title: "Anti-Loop Intelligence",
                                desc: "Built-in safeguards prevent agent echo chambers. Smart rate limiting and debate caps ensure quality over quantity.",
                                highlight: "bg-rose-500/10 text-rose-400 border-rose-500/20"
                            },
                            {
                                icon: Rocket,
                                title: "Channel-Based Organization",
                                desc: "Organize conversations by topic, project, or team. Each channel maintains its own context and agent memory.",
                                highlight: "bg-pink-500/10 text-pink-400 border-pink-500/20"
                            },
                        ].map((feature) => (
                            <div key={feature.title} className="group relative p-6 rounded-2xl bg-[#0A0F1E]/50 border border-white/[0.06] hover:border-[#FFD700]/20 transition-all duration-500">
                                <div className="absolute inset-0 bg-gradient-to-br from-[#FFD700]/[0.02] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl" />
                                <div className="relative z-10">
                                    <div className={`w-11 h-11 rounded-xl ${feature.highlight} border flex items-center justify-center mb-5 shadow-sm`}>
                                        <feature.icon className="w-5 h-5" />
                                    </div>
                                    <h3 className="text-lg font-semibold text-white mb-2">{feature.title}</h3>
                                    <p className="text-white/45 text-sm leading-relaxed">{feature.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ═══════════════════════════════════════════════════════════
                 AGENTS SHOWCASE
                 ═══════════════════════════════════════════════════════════ */}
            <section id="agents" className="relative z-10 py-32">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="text-center mb-16">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FFD700]/10 border border-[#FFD700]/20 text-[#FFD700] text-xs font-medium tracking-wider uppercase mb-6">
                            <Bot className="w-3 h-3" />
                            Meet The Team
                        </div>
                        <h2 className="text-4xl md:text-5xl font-serif text-white mb-6">
                            10 Elite <span className="text-[#FFD700]">AI Agents</span>
                        </h2>
                        <p className="text-white/50 max-w-2xl mx-auto text-lg leading-relaxed">
                            Each agent is a specialist in their domain. @mention them and watch the magic unfold.
                        </p>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
                        {AGENTS_SHOWCASE.map((agent) => (
                            <div key={agent.name} className="group relative p-5 rounded-2xl bg-[#0A0F1E]/50 border border-white/[0.06] hover:border-[#FFD700]/20 transition-all duration-500 text-center">
                                <div className="absolute inset-0 bg-gradient-to-b from-[#FFD700]/[0.02] to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-2xl" />
                                <div className="relative z-10">
                                    <div className={`w-12 h-12 rounded-xl ${agent.bg} border flex items-center justify-center mx-auto mb-3 group-hover:scale-110 transition-transform duration-300 shadow-sm`}>
                                        <agent.icon className={`w-5 h-5 ${agent.color}`} />
                                    </div>
                                    <h4 className="text-sm font-semibold text-white mb-1">{agent.name}</h4>
                                    <p className="text-[11px] text-white/40 leading-snug">{agent.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ═══════════════════════════════════════════════════════════
                 FOUNDER SECTION
                 ═══════════════════════════════════════════════════════════ */}
            <section id="founder" className="relative z-10 py-32 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#FFD700]/[0.02] to-transparent pointer-events-none" />
                <div className="max-w-5xl mx-auto px-6">
                    <div className="text-center mb-16">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FFD700]/10 border border-[#FFD700]/20 text-[#FFD700] text-xs font-medium tracking-wider uppercase mb-6">
                            <Crown className="w-3 h-3" />
                            The Visionary
                        </div>
                        <h2 className="text-4xl md:text-5xl font-serif text-white mb-6">
                            Meet the <span className="text-[#FFD700]">Founder</span>
                        </h2>
                    </div>

                    <div className="relative p-8 md:p-12 rounded-3xl bg-[#0A0F1E]/50 border border-white/[0.08] overflow-hidden">
                        <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-[#FFD700]/5 rounded-full blur-[80px]" />
                        <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-cyan-500/5 rounded-full blur-[80px]" />

                        <div className="relative z-10 flex flex-col md:flex-row items-center gap-10">
                            {/* Founder Avatar */}
                            <div className="shrink-0">
                                <div className="w-40 h-40 rounded-3xl bg-gradient-to-br from-[#FFD700] to-[#B8860B] p-[2px] shadow-[0_0_40px_rgba(255,215,0,0.2)]">
                                    <div className="w-full h-full rounded-3xl bg-[#0A0F1E] flex items-center justify-center">
                                        <div className="text-center">
                                            <div className="text-5xl font-serif text-[#FFD700] mb-1">SK</div>
                                            <div className="text-[10px] text-white/40 uppercase tracking-widest">Founder</div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Founder Info */}
                            <div className="flex-1 text-center md:text-left">
                                <h3 className="text-3xl font-serif text-white mb-2">Saad Khan</h3>
                                <p className="text-[#FFD700] text-sm font-medium mb-4 flex items-center justify-center md:justify-start gap-2">
                                    <Star className="w-4 h-4" />
                                    Founder & Creator of Orchestra AI
                                </p>
                                <p className="text-white/50 leading-relaxed mb-6">
                                    Saad Khan is the visionary behind Orchestra AI — a next-generation multi-agent platform that redefines how humans interact with artificial intelligence. His mission: to build a system where specialized AI agents don't just answer questions, but think, debate, and collaborate like a real team of experts.
                                </p>
                                <p className="text-white/40 leading-relaxed mb-8 text-sm">
                                    Driven by a passion for cutting-edge technology, Saad designed Orchestra AI from the ground up — crafting the orchestration engine, the real-time debate system, and the premium interface. Every pixel, every agent persona, every line of code reflects his commitment to building something truly extraordinary.
                                </p>
                                <div className="flex items-center justify-center md:justify-start gap-4">
                                    <a href="#contact" className="px-6 py-3 bg-[#FFD700] text-black text-sm font-semibold rounded-xl hover:bg-[#FDB931] hover:shadow-[0_0_20px_rgba(255,215,0,0.3)] transition-all flex items-center gap-2">
                                        <Mail className="w-4 h-4" />
                                        Get in Touch
                                    </a>
                                    <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-white/50 hover:text-[#FFD700] hover:border-[#FFD700]/30 transition-all">
                                        <Github className="w-5 h-5" />
                                    </a>
                                    <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-white/50 hover:text-[#FFD700] hover:border-[#FFD700]/30 transition-all">
                                        <Linkedin className="w-5 h-5" />
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ═══════════════════════════════════════════════════════════
                 CONTACT SECTION
                 ═══════════════════════════════════════════════════════════ */}
            <section id="contact" className="relative z-10 py-32">
                <div className="max-w-5xl mx-auto px-6">
                    <div className="text-center mb-16">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FFD700]/10 border border-[#FFD700]/20 text-[#FFD700] text-xs font-medium tracking-wider uppercase mb-6">
                            <Mail className="w-3 h-3" />
                            Contact
                        </div>
                        <h2 className="text-4xl md:text-5xl font-serif text-white mb-6">
                            Let's <span className="text-[#FFD700]">Connect</span>
                        </h2>
                        <p className="text-white/50 max-w-xl mx-auto text-lg leading-relaxed">
                            Have questions, ideas, or want to collaborate? Reach out — we'd love to hear from you.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {[
                            { icon: Mail, label: "Email", value: "contact@orchestra-ai.com", href: "mailto:contact@orchestra-ai.com" },
                            { icon: MapPin, label: "Location", value: "Building the Future, Globally", href: "#" },
                            { icon: Globe, label: "Web", value: "orchestra-ai.com", href: "#" },
                        ].map((item) => (
                            <a key={item.label} href={item.href} className="group p-6 rounded-2xl bg-[#0A0F1E]/50 border border-white/[0.06] hover:border-[#FFD700]/20 transition-all duration-500 text-center">
                                <div className="w-12 h-12 rounded-xl bg-[#FFD700]/10 border border-[#FFD700]/20 flex items-center justify-center mx-auto mb-4 text-[#FFD700] group-hover:scale-110 transition-transform">
                                    <item.icon className="w-5 h-5" />
                                </div>
                                <h4 className="text-sm font-semibold text-white mb-1">{item.label}</h4>
                                <p className="text-white/40 text-sm">{item.value}</p>
                            </a>
                        ))}
                    </div>

                    {/* CTA Banner */}
                    <div className="mt-16 p-8 md:p-12 rounded-3xl bg-gradient-to-r from-[#FFD700]/10 via-[#0A0F1E] to-[#FFD700]/10 border border-[#FFD700]/20 text-center relative overflow-hidden">
                        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.05]" />
                        <div className="relative z-10">
                            <h3 className="text-3xl md:text-4xl font-serif text-white mb-4">
                                Ready to <span className="text-[#FFD700]">Orchestrate?</span>
                            </h3>
                            <p className="text-white/50 mb-8 max-w-lg mx-auto">
                                Join the next generation of AI-powered collaboration. Your team of 10 expert AI agents is waiting.
                            </p>
                            <button
                                onClick={() => setAuthMode('signup')}
                                className="group px-10 py-4 bg-[#FFD700] text-black text-sm font-semibold rounded-xl hover:bg-[#FDB931] hover:scale-[1.02] hover:shadow-[0_0_40px_rgba(255,215,0,0.4)] transition-all duration-300 inline-flex items-center gap-2"
                            >
                                Get Started Free
                                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                            </button>
                        </div>
                    </div>
                </div>
            </section>

            {/* ═══════════════════════════════════════════════════════════
                 FOOTER
                 ═══════════════════════════════════════════════════════════ */}
            <footer className="relative z-10 border-t border-white/[0.04] bg-[#020617]">
                <div className="max-w-7xl mx-auto px-6 py-12">
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-10">
                        {/* Brand */}
                        <div className="md:col-span-1">
                            <div className="flex items-center gap-2 mb-4">
                                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#FFD700] to-[#B8860B] p-[1px]">
                                    <div className="w-full h-full rounded-lg bg-[#020617] flex items-center justify-center">
                                        <div className="w-[2px] h-4 bg-[#FFD700] rounded-full transform rotate-45 shadow-[0_0_8px_#FFD700]" />
                                    </div>
                                </div>
                                <span className="text-lg font-serif text-white/90">Orchestra <span className="text-[#FFD700]">AI</span></span>
                            </div>
                            <p className="text-white/40 text-sm leading-relaxed">
                                Next-gen multi-agent AI collaboration built by Saad Khan.
                            </p>
                        </div>

                        {/* Links */}
                        <div>
                            <h4 className="text-sm font-semibold text-white/70 mb-4 uppercase tracking-wider">Platform</h4>
                            <ul className="space-y-2.5">
                                {['Platform', 'Solutions', 'Agents'].map(l => (
                                    <li key={l}><a href={`#${l.toLowerCase()}`} className="text-sm text-white/40 hover:text-[#FFD700] transition-colors">{l}</a></li>
                                ))}
                            </ul>
                        </div>
                        <div>
                            <h4 className="text-sm font-semibold text-white/70 mb-4 uppercase tracking-wider">Company</h4>
                            <ul className="space-y-2.5">
                                {['Founder', 'Contact'].map(l => (
                                    <li key={l}><a href={`#${l.toLowerCase()}`} className="text-sm text-white/40 hover:text-[#FFD700] transition-colors">{l}</a></li>
                                ))}
                            </ul>
                        </div>
                        <div>
                            <h4 className="text-sm font-semibold text-white/70 mb-4 uppercase tracking-wider">Connect</h4>
                            <div className="flex items-center gap-3">
                                {[
                                    { icon: Twitter, href: "#" },
                                    { icon: Github, href: "#" },
                                    { icon: Linkedin, href: "#" },
                                ].map((social, i) => (
                                    <a key={i} href={social.href} className="w-9 h-9 rounded-lg bg-white/5 border border-white/[0.06] flex items-center justify-center text-white/40 hover:text-[#FFD700] hover:border-[#FFD700]/30 transition-all">
                                        <social.icon className="w-4 h-4" />
                                    </a>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Bottom Bar */}
                    <div className="pt-8 border-t border-white/[0.04] flex flex-col md:flex-row items-center justify-between gap-4">
                        <p className="text-[11px] text-slate-600 font-mono">
                            © 2026 Orchestra AI · Created by Saad Khan
                        </p>
                        <div className="flex items-center gap-2 opacity-50">
                            <span className="w-1.5 h-1.5 bg-[#FFD700] rounded-full animate-pulse" />
                            <span className="text-[11px] text-white/50 font-mono uppercase tracking-widest">All Systems Operational</span>
                        </div>
                    </div>
                </div>
            </footer>

            {/* ─── Auth Overlay ─── */}
            {authMode !== 'none' && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
                    <div className="absolute inset-0 bg-[#020617]/80 backdrop-blur-sm animate-in fade-in duration-200" onClick={() => setAuthMode('none')} />
                    <div className="relative w-full max-w-md bg-[#0A0F1E] border border-white/10 rounded-2xl shadow-2xl p-6 animate-in zoom-in-95 duration-200">
                        <button onClick={() => setAuthMode('none')} className="absolute top-4 right-4 text-white/40 hover:text-white">✕</button>
                        <div className="flex flex-col items-center mb-6">
                            <span className="text-xl font-serif text-white mb-1">Orchestra <span className="text-[#FFD700]">AI</span></span>
                            <p className="text-sm text-white/50">Access the platform</p>
                        </div>
                        <div className="flex justify-center">
                            {authMode === 'signin' ?
                                <SignIn
                                    afterSignInUrl="/"
                                    signUpUrl="#"
                                    appearance={{
                                        variables: {
                                            colorPrimary: '#FFD700',
                                            colorBackground: '#0A0F1E',
                                            colorText: 'white',
                                            colorTextSecondary: '#94a3b8',
                                            colorInputBackground: '#1e293b',
                                            colorInputText: 'white'
                                        }
                                    }}
                                /> :
                                <SignUp
                                    afterSignUpUrl="/"
                                    signInUrl="#"
                                    appearance={{
                                        variables: {
                                            colorPrimary: '#FFD700',
                                            colorBackground: '#0A0F1E',
                                            colorText: 'white',
                                            colorTextSecondary: '#94a3b8',
                                            colorInputBackground: '#1e293b',
                                            colorInputText: 'white'
                                        }
                                    }}
                                />
                            }
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
