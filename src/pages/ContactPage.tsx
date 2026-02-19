import { Mail, Globe, Github, ArrowRight, CheckCircle, Loader2 } from "lucide-react";
import { useState } from "react";

export function ContactPage() {
    const [formData, setFormData] = useState({ name: '', email: '', message: '' });
    const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!formData.name || !formData.email || !formData.message) return;

        setStatus('sending');
        try {
            const response = await fetch('https://formsubmit.co/ajax/memaliksaad17@gmail.com', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json',
                },
                body: JSON.stringify({
                    name: formData.name,
                    email: formData.email,
                    message: formData.message,
                    _subject: `Orchestra AI Contact from ${formData.name}`,
                }),
            });

            if (response.ok) {
                setStatus('sent');
                setFormData({ name: '', email: '', message: '' });
                setTimeout(() => setStatus('idle'), 5000);
            } else {
                setStatus('error');
                setTimeout(() => setStatus('idle'), 3000);
            }
        } catch {
            setStatus('error');
            setTimeout(() => setStatus('idle'), 3000);
        }
    };

    return (
        <div className="max-w-5xl mx-auto px-6 py-24">
            {/* Header */}
            <div className="text-center mb-16">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FFD700]/10 border border-[#FFD700]/20 text-[#FFD700] text-xs font-medium tracking-wider uppercase mb-6">
                    <Mail className="w-3 h-3" />
                    Contact
                </div>
                <h1 className="text-4xl md:text-6xl font-serif text-white mb-6">
                    Let's <span className="text-[#FFD700]">Connect</span>
                </h1>
                <p className="text-white/50 max-w-xl mx-auto text-lg leading-relaxed">
                    Have questions, ideas, or want to collaborate? Send me a message — it comes straight to my inbox.
                </p>
            </div>

            {/* Contact Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
                <a href="mailto:memaliksaad17@gmail.com" className="group p-8 rounded-2xl bg-[#0A0F1E]/50 border border-white/[0.06] hover:border-[#FFD700]/20 transition-all duration-500 text-center">
                    <div className="w-14 h-14 rounded-xl bg-[#FFD700]/10 border border-[#FFD700]/20 flex items-center justify-center mx-auto mb-5 text-[#FFD700] group-hover:scale-110 transition-transform">
                        <Mail className="w-6 h-6" />
                    </div>
                    <h4 className="text-lg font-semibold text-white mb-1">Email</h4>
                    <p className="text-white/40 text-sm">memaliksaad17@gmail.com</p>
                </a>

                <a href="http://maliksaad.bio.link/" target="_blank" rel="noopener noreferrer" className="group p-8 rounded-2xl bg-[#0A0F1E]/50 border border-white/[0.06] hover:border-[#FFD700]/20 transition-all duration-500 text-center">
                    <div className="w-14 h-14 rounded-xl bg-[#FFD700]/10 border border-[#FFD700]/20 flex items-center justify-center mx-auto mb-5 text-[#FFD700] group-hover:scale-110 transition-transform">
                        <Globe className="w-6 h-6" />
                    </div>
                    <h4 className="text-lg font-semibold text-white mb-1">Portfolio</h4>
                    <p className="text-white/40 text-sm">maliksaad.bio.link</p>
                </a>

                <a href="https://github.com/MALIKSAAD-dev" target="_blank" rel="noopener noreferrer" className="group p-8 rounded-2xl bg-[#0A0F1E]/50 border border-white/[0.06] hover:border-[#FFD700]/20 transition-all duration-500 text-center">
                    <div className="w-14 h-14 rounded-xl bg-[#FFD700]/10 border border-[#FFD700]/20 flex items-center justify-center mx-auto mb-5 text-[#FFD700] group-hover:scale-110 transition-transform">
                        <Github className="w-6 h-6" />
                    </div>
                    <h4 className="text-lg font-semibold text-white mb-1">GitHub</h4>
                    <p className="text-white/40 text-sm">MALIKSAAD-dev</p>
                </a>
            </div>

            {/* Contact Form */}
            <div className="p-8 md:p-12 rounded-3xl bg-[#0A0F1E]/50 border border-white/[0.08] overflow-hidden relative mb-16">
                <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-[#FFD700]/5 rounded-full blur-[80px]" />
                <div className="relative z-10">
                    <h3 className="text-2xl font-serif text-white mb-2 text-center">Send Me a <span className="text-[#FFD700]">Message</span></h3>
                    <p className="text-white/40 text-sm text-center mb-8">Your message will be delivered directly to my Gmail inbox.</p>

                    <form className="max-w-2xl mx-auto space-y-6" onSubmit={handleSubmit}>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label className="block text-sm text-white/50 mb-2 font-medium">Your Name *</label>
                                <input
                                    type="text"
                                    required
                                    placeholder="What's your name?"
                                    value={formData.name}
                                    onChange={(e) => setFormData(p => ({ ...p, name: e.target.value }))}
                                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-white/25 focus:border-[#FFD700]/50 focus:outline-none focus:ring-1 focus:ring-[#FFD700]/30 transition-all text-sm"
                                />
                            </div>
                            <div>
                                <label className="block text-sm text-white/50 mb-2 font-medium">Your Email *</label>
                                <input
                                    type="email"
                                    required
                                    placeholder="your.email@gmail.com"
                                    value={formData.email}
                                    onChange={(e) => setFormData(p => ({ ...p, email: e.target.value }))}
                                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-white/25 focus:border-[#FFD700]/50 focus:outline-none focus:ring-1 focus:ring-[#FFD700]/30 transition-all text-sm"
                                />
                            </div>
                        </div>
                        <div>
                            <label className="block text-sm text-white/50 mb-2 font-medium">What would you like to say or ask? *</label>
                            <textarea
                                rows={5}
                                required
                                placeholder="Tell me what's on your mind — questions, feedback, ideas, collaboration..."
                                value={formData.message}
                                onChange={(e) => setFormData(p => ({ ...p, message: e.target.value }))}
                                className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-white/25 focus:border-[#FFD700]/50 focus:outline-none focus:ring-1 focus:ring-[#FFD700]/30 transition-all text-sm resize-none"
                            />
                        </div>
                        <div className="text-center pt-2">
                            <button
                                type="submit"
                                disabled={status === 'sending'}
                                className="group px-10 py-4 bg-[#FFD700] text-black text-sm font-semibold rounded-xl hover:bg-[#FDB931] hover:scale-[1.02] hover:shadow-[0_0_30px_rgba(255,215,0,0.4)] transition-all inline-flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                {status === 'sending' && <><Loader2 className="w-4 h-4 animate-spin" /> Sending...</>}
                                {status === 'sent' && <><CheckCircle className="w-4 h-4" /> Sent Successfully!</>}
                                {status === 'error' && <>Failed — Try Again</>}
                                {status === 'idle' && <>Send Message <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" /></>}
                            </button>
                            {status === 'error' && (
                                <p className="text-rose-400 text-xs mt-3">Something went wrong. Please try emailing me directly at memaliksaad17@gmail.com</p>
                            )}
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
}
