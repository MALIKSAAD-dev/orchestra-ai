import { BrainCircuit, Zap, Shield, Users, Terminal, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

export function PlatformPage() {
    return (
        <div className="max-w-7xl mx-auto px-6 py-24">
            {/* Header */}
            <div className="text-center mb-20">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FFD700]/10 border border-[#FFD700]/20 text-[#FFD700] text-xs font-medium tracking-wider uppercase mb-6">
                    <Terminal className="w-3 h-3" />
                    The Platform
                </div>
                <h1 className="text-4xl md:text-6xl font-serif text-white mb-6">
                    Built for the <span className="text-[#FFD700]">Future</span> of AI
                </h1>
                <p className="text-white/50 max-w-2xl mx-auto text-lg leading-relaxed">
                    A next-generation multi-agent orchestration system where specialized AI experts collaborate in real-time to solve complex problems together.
                </p>
            </div>

            {/* Bento Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-20">
                {/* Large Card */}
                <div className="md:col-span-2 group relative p-10 rounded-3xl border border-white/[0.08] bg-[#0A0F1E]/50 backdrop-blur-sm overflow-hidden hover:border-[#FFD700]/30 transition-colors duration-500">
                    <div className="absolute inset-0 bg-gradient-to-br from-[#FFD700]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    <div className="relative z-10">
                        <div className="w-14 h-14 rounded-2xl bg-[#FFD700]/10 flex items-center justify-center mb-6 text-[#FFD700] shadow-[0_0_20px_rgba(255,215,0,0.1)]">
                            <BrainCircuit className="w-7 h-7" />
                        </div>
                        <h3 className="text-3xl font-serif text-white mb-4">Agentic Orchestration</h3>
                        <p className="text-white/50 leading-relaxed max-w-lg text-lg">
                            Beyond simple chatbots. Our platform enables intelligent, cross-functional coordination between 10 specialized autonomous agents — each a domain expert with unique personality and skills.
                        </p>
                    </div>
                    <div className="absolute top-10 right-10 w-40 h-40 bg-[#FFD700]/10 rounded-full blur-[50px] group-hover:bg-[#FFD700]/20 transition-colors" />
                </div>

                <div className="group relative p-8 rounded-3xl border border-white/[0.08] bg-[#0A0F1E]/50 backdrop-blur-sm overflow-hidden hover:border-[#FFD700]/30 transition-colors duration-500">
                    <div className="absolute inset-0 bg-gradient-to-br from-[#FFD700]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    <div className="relative z-10">
                        <div className="w-12 h-12 rounded-2xl bg-[#FFD700]/10 flex items-center justify-center mb-6 text-[#FFD700]">
                            <Zap className="w-6 h-6" />
                        </div>
                        <h3 className="text-xl font-serif text-white mb-3">Ultra-Fast Inference</h3>
                        <p className="text-white/50 text-sm leading-relaxed">
                            Optimized for simultaneous multi-agent reasoning with sub-50ms latency. Every agent responds instantly.
                        </p>
                    </div>
                </div>

                <div className="group relative p-8 rounded-3xl border border-white/[0.08] bg-[#0A0F1E]/50 backdrop-blur-sm overflow-hidden hover:border-[#FFD700]/30 transition-colors duration-500">
                    <div className="absolute inset-0 bg-gradient-to-br from-[#FFD700]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    <div className="relative z-10">
                        <div className="w-12 h-12 rounded-2xl bg-[#FFD700]/10 flex items-center justify-center mb-6 text-[#FFD700]">
                            <Shield className="w-6 h-6" />
                        </div>
                        <h3 className="text-xl font-serif text-white mb-3">Real-Time Sync</h3>
                        <p className="text-white/50 text-sm leading-relaxed">
                            Powered by WebSocket infrastructure for instant multi-agent debate and collaboration with zero perceivable delay.
                        </p>
                    </div>
                </div>

                <div className="md:col-span-2 group relative p-10 rounded-3xl border border-white/[0.08] bg-[#0A0F1E]/50 backdrop-blur-sm overflow-hidden hover:border-[#FFD700]/30 transition-colors duration-500">
                    <div className="absolute inset-0 bg-gradient-to-br from-[#FFD700]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    <div className="relative z-10">
                        <div className="w-14 h-14 rounded-2xl bg-[#FFD700]/10 flex items-center justify-center mb-6 text-[#FFD700]">
                            <Users className="w-7 h-7" />
                        </div>
                        <h3 className="text-3xl font-serif text-white mb-4">Human + AI Collaboration</h3>
                        <p className="text-white/50 leading-relaxed max-w-lg text-lg">
                            Create channels and groups where humans and AI agents coexist. @mention any agent to bring expert-level knowledge into your conversation instantly.
                        </p>
                    </div>
                    <div className="absolute bottom-0 right-0 w-[300px] h-[150px] bg-gradient-to-t from-[#FFD700]/5 to-transparent" />
                </div>
            </div>

            {/* Architecture Section */}
            <div className="text-center mb-16">
                <h2 className="text-3xl font-serif text-white mb-4">How It <span className="text-[#FFD700]">Works</span></h2>
                <p className="text-white/40 max-w-xl mx-auto">Three simple steps to harness the power of multi-agent intelligence.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-20">
                {[
                    { step: "01", title: "Open a Channel", desc: "Create or join a workspace channel for your project, topic, or team." },
                    { step: "02", title: "@Mention an Agent", desc: "Type @ and select from 10 specialized AI agents. Ask anything in their domain." },
                    { step: "03", title: "Watch the Magic", desc: "Agents respond individually or debate each other, providing 360° insights." },
                ].map((item) => (
                    <div key={item.step} className="p-8 rounded-2xl bg-[#0A0F1E]/50 border border-white/[0.06] text-center group hover:border-[#FFD700]/20 transition-all">
                        <div className="text-4xl font-serif text-[#FFD700]/30 mb-4 group-hover:text-[#FFD700]/60 transition-colors">{item.step}</div>
                        <h4 className="text-lg font-semibold text-white mb-2">{item.title}</h4>
                        <p className="text-white/40 text-sm leading-relaxed">{item.desc}</p>
                    </div>
                ))}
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
