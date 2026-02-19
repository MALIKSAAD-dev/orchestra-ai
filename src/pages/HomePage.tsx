import { ArrowRight, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";

export function HomePage() {
    return (
        <>
            {/* Hero */}
            <main className="flex flex-col items-center justify-center pt-24 pb-32 px-4 text-center max-w-5xl mx-auto">
                <div className="mb-8">
                    <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#FFD700]/10 border border-[#FFD700]/20 text-[#FFD700] text-xs font-medium tracking-wide uppercase shadow-[0_0_15px_rgba(255,215,0,0.1)]">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#FFD700] animate-pulse" />
                        System Operational · 10 Agents Online
                    </div>
                </div>

                <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif tracking-tight text-white mb-8 leading-[1.1]">
                    Orchestrate <br className="hidden md:block" />
                    <span className="text-[#FFD700] drop-shadow-[0_0_15px_rgba(255,215,0,0.5)]">
                        Intelligence.
                    </span>
                </h1>

                <p className="text-lg md:text-xl text-white/50 max-w-2xl mb-12 leading-relaxed">
                    Where Autonomous Expertise Meets Unified Execution.
                    <br />
                    Deploy a coordinated fleet of AI agents with shared situational awareness.
                </p>

                <div className="flex flex-col sm:flex-row items-center gap-4">
                    <Link
                        to="/platform"
                        className="group relative px-8 py-4 bg-[#FFD700] text-black text-sm font-semibold rounded-xl hover:bg-[#FDB931] hover:scale-[1.02] hover:shadow-[0_0_30px_rgba(255,215,0,0.4)] transition-all duration-300 w-full sm:w-auto overflow-hidden"
                    >
                        <span className="relative z-10 flex items-center justify-center gap-2">
                            Explore Platform
                            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        </span>
                        <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
                    </Link>

                    <Link to="/agents" className="group px-8 py-4 bg-white/5 text-white text-sm font-medium border border-white/10 rounded-xl hover:bg-white/10 hover:border-white/20 transition-all w-full sm:w-auto flex items-center justify-center gap-2">
                        Meet the Agents
                        <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </Link>
                </div>

                {/* Stats */}
                <div className="mt-20 grid grid-cols-3 gap-8 md:gap-16">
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

            {/* Quick Feature Cards */}
            <section className="max-w-7xl mx-auto px-6 pb-32">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {[
                        { title: "Multi-Agent Orchestration", desc: "10 specialized AI experts working together under one roof.", link: "/platform" },
                        { title: "Why Orchestra AI?", desc: "Not just a chatbot — a full team of collaborating intelligence.", link: "/solutions" },
                        { title: "Built by Saad Khan", desc: "The visionary behind next-gen multi-agent collaboration.", link: "/founder" },
                    ].map((card) => (
                        <Link key={card.title} to={card.link} className="group p-8 rounded-3xl border border-white/[0.08] bg-[#0A0F1E]/50 backdrop-blur-sm hover:border-[#FFD700]/30 transition-all duration-500 relative overflow-hidden">
                            <div className="absolute inset-0 bg-gradient-to-br from-[#FFD700]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                            <div className="relative z-10">
                                <h3 className="text-xl font-serif text-white mb-3 group-hover:text-[#FFD700] transition-colors">{card.title}</h3>
                                <p className="text-white/50 text-sm leading-relaxed mb-4">{card.desc}</p>
                                <span className="text-[#FFD700] text-xs font-medium flex items-center gap-1 group-hover:gap-2 transition-all">
                                    Learn More <ArrowRight className="w-3 h-3" />
                                </span>
                            </div>
                        </Link>
                    ))}
                </div>
            </section>
        </>
    );
}
