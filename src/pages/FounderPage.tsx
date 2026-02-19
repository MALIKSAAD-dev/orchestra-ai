import { Crown, Star, Mail, Github, Globe, Code2, BrainCircuit, Rocket, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

export function FounderPage() {
    return (
        <div className="max-w-5xl mx-auto px-6 py-24">
            {/* Header */}
            <div className="text-center mb-16">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FFD700]/10 border border-[#FFD700]/20 text-[#FFD700] text-xs font-medium tracking-wider uppercase mb-6">
                    <Crown className="w-3 h-3" />
                    The Founder
                </div>
                <h1 className="text-4xl md:text-6xl font-serif text-white mb-6">
                    Hey, I'm <span className="text-[#FFD700]">Saad Khan</span>
                </h1>
            </div>

            {/* Founder Card */}
            <div className="relative p-8 md:p-12 rounded-3xl bg-[#0A0F1E]/50 border border-white/[0.08] overflow-hidden mb-16">
                <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-[#FFD700]/5 rounded-full blur-[80px]" />
                <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-cyan-500/5 rounded-full blur-[80px]" />

                <div className="relative z-10 flex flex-col md:flex-row items-center gap-10">
                    {/* Avatar */}
                    <div className="shrink-0">
                        <div className="w-44 h-44 rounded-3xl bg-gradient-to-br from-[#FFD700] to-[#B8860B] p-[2px] shadow-[0_0_40px_rgba(255,215,0,0.2)]">
                            <div className="w-full h-full rounded-3xl bg-[#0A0F1E] flex items-center justify-center">
                                <div className="text-center">
                                    <div className="text-5xl font-serif text-[#FFD700] mb-1">SK</div>
                                    <div className="text-[10px] text-white/40 uppercase tracking-widest">Founder & CEO</div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Info */}
                    <div className="flex-1 text-center md:text-left">
                        <h2 className="text-3xl font-serif text-white mb-2">Saad Khan</h2>
                        <p className="text-[#FFD700] text-sm font-medium mb-5 flex items-center justify-center md:justify-start gap-2">
                            <Star className="w-4 h-4" />
                            Founder & Creator of Orchestra AI
                        </p>
                        <p className="text-white/50 leading-relaxed mb-4 text-lg">
                            I built Orchestra AI from scratch — every agent persona, every line of the orchestration engine, and every pixel of the interface. My goal was simple: build something truly extraordinary.
                        </p>
                        <p className="text-white/40 leading-relaxed mb-8">
                            I wanted to create a system where AI agents don't just answer questions — they think, debate, and collaborate like a real team of experts. Not one chatbot, but an entire squad of specialists working together under one roof. This is my vision for the future of human-AI interaction, and I'm building it one line of code at a time.
                        </p>
                        <div className="flex items-center justify-center md:justify-start gap-4">
                            <Link to="/contact" className="px-6 py-3 bg-[#FFD700] text-black text-sm font-semibold rounded-xl hover:bg-[#FDB931] hover:shadow-[0_0_20px_rgba(255,215,0,0.3)] transition-all flex items-center gap-2">
                                <Mail className="w-4 h-4" /> Get in Touch
                            </Link>
                            <a href="https://github.com/MALIKSAAD-dev" target="_blank" rel="noopener noreferrer" className="w-11 h-11 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-white/50 hover:text-[#FFD700] hover:border-[#FFD700]/30 transition-all">
                                <Github className="w-5 h-5" />
                            </a>
                            <a href="http://maliksaad.bio.link/" target="_blank" rel="noopener noreferrer" className="w-11 h-11 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-white/50 hover:text-[#FFD700] hover:border-[#FFD700]/30 transition-all">
                                <Globe className="w-5 h-5" />
                            </a>
                        </div>
                    </div>
                </div>
            </div>

            {/* Values / Vision */}
            <div className="mb-16">
                <h3 className="text-2xl font-serif text-white text-center mb-10">My <span className="text-[#FFD700]">Vision</span></h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {[
                        { icon: BrainCircuit, title: "AI That Thinks Together", desc: "Not one bot — I built an entire team of specialists collaborating in real-time to solve complex problems together." },
                        { icon: Code2, title: "Built From Scratch", desc: "Every line of the orchestration engine, every agent persona, every UI element — I crafted it all from the ground up." },
                        { icon: Rocket, title: "Pushing Boundaries", desc: "Orchestra AI isn't just a product — it's my statement about the future of human-AI interaction." },
                    ].map((v) => (
                        <div key={v.title} className="p-6 rounded-2xl bg-[#0A0F1E]/50 border border-white/[0.06] text-center group hover:border-[#FFD700]/20 transition-all">
                            <div className="w-12 h-12 rounded-xl bg-[#FFD700]/10 border border-[#FFD700]/20 flex items-center justify-center mx-auto mb-4 text-[#FFD700] group-hover:scale-110 transition-transform">
                                <v.icon className="w-5 h-5" />
                            </div>
                            <h4 className="text-lg font-semibold text-white mb-2">{v.title}</h4>
                            <p className="text-white/40 text-sm leading-relaxed">{v.desc}</p>
                        </div>
                    ))}
                </div>
            </div>

            {/* CTA */}
            <div className="text-center">
                <Link to="/platform" className="inline-flex items-center gap-2 px-8 py-4 bg-[#FFD700] text-black text-sm font-semibold rounded-xl hover:bg-[#FDB931] hover:shadow-[0_0_30px_rgba(255,215,0,0.4)] transition-all">
                    Explore the Platform <ArrowRight className="w-4 h-4" />
                </Link>
            </div>
        </div>
    );
}
