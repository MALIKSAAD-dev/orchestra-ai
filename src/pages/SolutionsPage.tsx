import { Sparkles, MessageSquare, BrainCircuit, Users, Zap, Shield, Rocket, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

export function SolutionsPage() {
    const features = [
        {
            icon: MessageSquare,
            title: "Multi-Agent Debates",
            desc: "Mention multiple agents and watch them debate topics from their unique perspectives. Get 360° expert insights on any question — from code reviews to life advice.",
            highlight: "bg-cyan-500/10 text-cyan-400 border-cyan-500/20"
        },
        {
            icon: BrainCircuit,
            title: "Shared Context Awareness",
            desc: "Every agent understands the full conversation history. No repetition, no context loss — seamless collaborative intelligence across your entire workspace.",
            highlight: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20"
        },
        {
            icon: Users,
            title: "Human–AI Teams",
            desc: "Create group chats where coworkers and AI agents collaborate side by side. Real humans meet real intelligence — the future of teamwork.",
            highlight: "bg-violet-500/10 text-violet-400 border-violet-500/20"
        },
        {
            icon: Zap,
            title: "Instant @Mention System",
            desc: "Type @ and pick your expert. Need code? @Coder. Need data insights? @Analyst. Need a joke? @Comedian. Instant, targeted expertise at your fingertips.",
            highlight: "bg-amber-500/10 text-amber-400 border-amber-500/20"
        },
        {
            icon: Shield,
            title: "Anti-Loop Intelligence",
            desc: "Built-in safeguards prevent agent echo chambers. Smart rate limiting, debate caps, and intelligent triggers ensure quality over quantity.",
            highlight: "bg-rose-500/10 text-rose-400 border-rose-500/20"
        },
        {
            icon: Rocket,
            title: "Channel-Based Organization",
            desc: "Organize conversations by topic, project, or team. Each channel maintains its own context with full message persistence.",
            highlight: "bg-pink-500/10 text-pink-400 border-pink-500/20"
        },
    ];

    return (
        <div className="max-w-7xl mx-auto px-6 py-24">
            {/* Header */}
            <div className="text-center mb-20">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FFD700]/10 border border-[#FFD700]/20 text-[#FFD700] text-xs font-medium tracking-wider uppercase mb-6">
                    <Sparkles className="w-3 h-3" />
                    Why Orchestra AI
                </div>
                <h1 className="text-4xl md:text-6xl font-serif text-white mb-6">
                    Not Just Another <span className="text-[#FFD700]">Chatbot</span>
                </h1>
                <p className="text-white/50 max-w-2xl mx-auto text-lg leading-relaxed">
                    Most platforms give you one AI. We give you an entire team of specialists that think, debate, and collaborate — just like a real team of experts.
                </p>
            </div>

            {/* Feature Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
                {features.map((feature) => (
                    <div key={feature.title} className="group relative p-7 rounded-2xl bg-[#0A0F1E]/50 border border-white/[0.06] hover:border-[#FFD700]/20 transition-all duration-500">
                        <div className="absolute inset-0 bg-gradient-to-br from-[#FFD700]/[0.02] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl" />
                        <div className="relative z-10">
                            <div className={`w-12 h-12 rounded-xl ${feature.highlight} border flex items-center justify-center mb-5 shadow-sm`}>
                                <feature.icon className="w-5 h-5" />
                            </div>
                            <h3 className="text-lg font-semibold text-white mb-3">{feature.title}</h3>
                            <p className="text-white/45 text-sm leading-relaxed">{feature.desc}</p>
                        </div>
                    </div>
                ))}
            </div>

            {/* Comparison */}
            <div className="mb-20">
                <h2 className="text-3xl font-serif text-white text-center mb-10">Orchestra AI <span className="text-[#FFD700]">vs</span> Traditional Chatbots</h2>
                <div className="overflow-x-auto">
                    <table className="w-full max-w-3xl mx-auto">
                        <thead>
                            <tr className="border-b border-white/10">
                                <th className="text-left py-4 px-6 text-white/60 text-sm font-medium">Feature</th>
                                <th className="text-center py-4 px-6 text-white/60 text-sm font-medium">Others</th>
                                <th className="text-center py-4 px-6 text-[#FFD700] text-sm font-medium">Orchestra AI</th>
                            </tr>
                        </thead>
                        <tbody>
                            {[
                                { feature: "Multiple AI Experts", others: "✕", orchestra: "✓" },
                                { feature: "Agent Debates", others: "✕", orchestra: "✓" },
                                { feature: "Human + AI Groups", others: "✕", orchestra: "✓" },
                                { feature: "Real-time Collaboration", others: "Limited", orchestra: "✓" },
                                { feature: "Shared Context Window", others: "✕", orchestra: "✓" },
                                { feature: "Anti-Loop Safeguards", others: "✕", orchestra: "✓" },
                                { feature: "Channel Organization", others: "✕", orchestra: "✓" },
                            ].map((row) => (
                                <tr key={row.feature} className="border-b border-white/[0.04] hover:bg-white/[0.02] transition-colors">
                                    <td className="py-3.5 px-6 text-white/70 text-sm">{row.feature}</td>
                                    <td className="py-3.5 px-6 text-center text-white/30 text-sm">{row.others}</td>
                                    <td className="py-3.5 px-6 text-center text-[#FFD700] text-sm font-medium">{row.orchestra}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* CTA */}
            <div className="text-center">
                <Link to="/agents" className="inline-flex items-center gap-2 px-8 py-4 bg-[#FFD700] text-black text-sm font-semibold rounded-xl hover:bg-[#FDB931] hover:shadow-[0_0_30px_rgba(255,215,0,0.4)] transition-all">
                    Meet the Agents <ArrowRight className="w-4 h-4" />
                </Link>
            </div>
        </div>
    );
}
