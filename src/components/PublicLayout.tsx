import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { Outlet } from "react-router-dom";

export function PublicLayout() {
    return (
        <div className="min-h-screen relative bg-[#020617] font-sans selection:bg-[#FFD700]/30 overflow-x-hidden">
            {/* Animated Background */}
            <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
                <div className="absolute top-[-10%] left-[-10%] w-[1000px] h-[1000px] bg-[#FFD700]/5 rounded-full blur-[120px] animate-pulse" style={{ animationDuration: '8s' }} />
                <div className="absolute bottom-[-10%] right-[-10%] w-[800px] h-[800px] bg-[#FFD700]/5 rounded-full blur-[120px] animate-pulse" style={{ animationDuration: '12s', animationDelay: '2s' }} />
                <div className="absolute top-[40%] left-[50%] w-[600px] h-[600px] bg-cyan-500/3 rounded-full blur-[100px] animate-pulse" style={{ animationDuration: '10s', animationDelay: '4s' }} />
                <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.03] mix-blend-overlay" />
            </div>

            {/* Fixed Navbar */}
            <Navbar />

            {/* Page Content (push down for fixed nav) */}
            <div className="pt-[72px] relative z-10">
                <Outlet />
            </div>

            {/* Footer */}
            <Footer />
        </div>
    );
}
