import { Link } from "react-router-dom";
import { Github, Globe } from "lucide-react";

export function Footer() {
    return (
        <footer className="relative z-10 border-t border-white/[0.04] bg-[#020617]">
            <div className="max-w-7xl mx-auto px-6 py-12">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-10">
                    {/* Brand */}
                    <div className="md:col-span-1">
                        <Link to="/" className="flex items-center gap-2 mb-4">
                            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#FFD700] to-[#B8860B] p-[1px]">
                                <div className="w-full h-full rounded-lg bg-[#020617] flex items-center justify-center">
                                    <div className="w-[2px] h-4 bg-[#FFD700] rounded-full transform rotate-45 shadow-[0_0_8px_#FFD700]" />
                                </div>
                            </div>
                            <span className="text-lg font-serif text-white/90">Orchestra <span className="text-[#FFD700]">AI</span></span>
                        </Link>
                        <p className="text-white/40 text-sm leading-relaxed">
                            Next-generation multi-agent AI collaboration. Built by Saad Khan.
                        </p>
                    </div>

                    {/* Platform Links */}
                    <div>
                        <h4 className="text-sm font-semibold text-white/70 mb-4 uppercase tracking-wider">Platform</h4>
                        <ul className="space-y-2.5">
                            {[{ label: 'Platform', path: '/platform' }, { label: 'Solutions', path: '/solutions' }, { label: 'Agents', path: '/agents' }].map(l => (
                                <li key={l.path}><Link to={l.path} className="text-sm text-white/40 hover:text-[#FFD700] transition-colors">{l.label}</Link></li>
                            ))}
                        </ul>
                    </div>

                    {/* Company Links */}
                    <div>
                        <h4 className="text-sm font-semibold text-white/70 mb-4 uppercase tracking-wider">Company</h4>
                        <ul className="space-y-2.5">
                            {[{ label: 'Founder', path: '/founder' }, { label: 'Contact', path: '/contact' }].map(l => (
                                <li key={l.path}><Link to={l.path} className="text-sm text-white/40 hover:text-[#FFD700] transition-colors">{l.label}</Link></li>
                            ))}
                        </ul>
                    </div>

                    {/* Social */}
                    <div>
                        <h4 className="text-sm font-semibold text-white/70 mb-4 uppercase tracking-wider">Connect</h4>
                        <div className="flex items-center gap-3">
                            <a href="http://maliksaad.bio.link/" target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-lg bg-white/5 border border-white/[0.06] flex items-center justify-center text-white/40 hover:text-[#FFD700] hover:border-[#FFD700]/30 transition-all">
                                <Globe className="w-4 h-4" />
                            </a>
                            <a href="https://github.com/MALIKSAAD-dev" target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-lg bg-white/5 border border-white/[0.06] flex items-center justify-center text-white/40 hover:text-[#FFD700] hover:border-[#FFD700]/30 transition-all">
                                <Github className="w-4 h-4" />
                            </a>
                        </div>
                    </div>
                </div>

                <div className="pt-8 border-t border-white/[0.04] flex flex-col md:flex-row items-center justify-between gap-4">
                    <p className="text-[11px] text-slate-600 font-mono">© 2026 Orchestra AI · Created by Saad Khan</p>
                    <div className="flex items-center gap-2 opacity-50">
                        <span className="w-1.5 h-1.5 bg-[#FFD700] rounded-full animate-pulse" />
                        <span className="text-[11px] text-white/50 font-mono uppercase tracking-widest">All Systems Operational</span>
                    </div>
                </div>
            </div>
        </footer>
    );
}
