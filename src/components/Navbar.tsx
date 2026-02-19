import { SignIn, SignUp } from "@clerk/clerk-react";
import { useState } from "react";
import { Link, useLocation } from "react-router-dom";

export function Navbar() {
    const [authMode, setAuthMode] = useState<'none' | 'signin' | 'signup'>('none');
    const location = useLocation();

    const NAV_LINKS = [
        { label: "Platform", path: "/platform" },
        { label: "Solutions", path: "/solutions" },
        { label: "Agents", path: "/agents" },
        { label: "Founder", path: "/founder" },
        { label: "Contact", path: "/contact" },
    ];

    return (
        <>
            <nav className="fixed top-0 left-0 right-0 z-50 backdrop-blur-xl bg-[#020617]/80 border-b border-white/[0.04]">
                <div className="flex items-center justify-between px-6 py-4 md:px-12 max-w-7xl mx-auto">
                    {/* Logo */}
                    <Link to="/" className="flex items-center gap-3 group cursor-pointer">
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
                    </Link>

                    {/* Desktop Links */}
                    <div className="hidden md:flex items-center gap-8">
                        {NAV_LINKS.map((item) => (
                            <Link
                                key={item.path}
                                to={item.path}
                                className={`text-sm font-medium transition-colors relative group ${location.pathname === item.path ? 'text-[#FFD700]' : 'text-white/60 hover:text-[#FFD700]'}`}
                            >
                                {item.label}
                                <span className={`absolute -bottom-1 left-0 h-[1px] bg-[#FFD700] transition-all ${location.pathname === item.path ? 'w-full' : 'w-0 group-hover:w-full'}`} />
                            </Link>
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
                            Sign Up
                        </button>
                    </div>

                    {/* Mobile */}
                    <button
                        onClick={() => setAuthMode('signin')}
                        className="md:hidden px-4 py-2 text-sm font-medium bg-[#FFD700] text-black rounded-lg"
                    >
                        Login
                    </button>
                </div>
            </nav>

            {/* Auth Overlay */}
            {authMode !== 'none' && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
                    <div className="absolute inset-0 bg-[#020617]/80 backdrop-blur-sm" onClick={() => setAuthMode('none')} />
                    <div className="relative w-full max-w-md bg-[#0A0F1E] border border-white/10 rounded-2xl shadow-2xl p-6">
                        <button onClick={() => setAuthMode('none')} className="absolute top-4 right-4 text-white/40 hover:text-white">✕</button>
                        <div className="flex flex-col items-center mb-6">
                            <span className="text-xl font-serif text-white mb-1">Orchestra <span className="text-[#FFD700]">AI</span></span>
                            <p className="text-sm text-white/50">Access the platform</p>
                        </div>
                        <div className="flex justify-center">
                            {authMode === 'signin' ?
                                <SignIn afterSignInUrl="/" signUpUrl="#" appearance={{ variables: { colorPrimary: '#FFD700', colorBackground: '#0A0F1E', colorText: 'white', colorTextSecondary: '#94a3b8', colorInputBackground: '#1e293b', colorInputText: 'white' } }} /> :
                                <SignUp afterSignUpUrl="/" signInUrl="#" appearance={{ variables: { colorPrimary: '#FFD700', colorBackground: '#0A0F1E', colorText: 'white', colorTextSecondary: '#94a3b8', colorInputBackground: '#1e293b', colorInputText: 'white' } }} />
                            }
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}
