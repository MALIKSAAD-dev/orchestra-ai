import { useUser } from "@clerk/clerk-react";
import { useEffect, useState } from "react";
import { Routes, Route } from "react-router-dom";
import { syncUserAndGetSession } from "./lib/auth";
import { Dashboard } from "./components/Dashboard";
import { NotificationSystem } from "./components/NotificationSystem";
import { PublicLayout } from "./components/PublicLayout";
import { HomePage } from "./pages/HomePage";
import { PlatformPage } from "./pages/PlatformPage";
import { SolutionsPage } from "./pages/SolutionsPage";
import { AgentsPage } from "./pages/AgentsPage";
import { FounderPage } from "./pages/FounderPage";
import { ContactPage } from "./pages/ContactPage";
import { AlertTriangle } from "lucide-react";

function App() {
  const { user, isSignedIn, isLoaded } = useUser();
  const [showError, setShowError] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (!isLoaded) setShowError(true);
    }, 5000);
    return () => clearTimeout(timer);
  }, [isLoaded]);

  useEffect(() => {
    if (isSignedIn && user) {
      console.log("Bridging Clerk User to Appwrite...");
      syncUserAndGetSession(user).then((success) => {
        if (success) {
          console.log("Bridge Successful!");
        }
      });
    }
  }, [isSignedIn, user]);

  // ── Error State ──
  if (showError) {
    return (
      <div className="min-h-screen bg-[#020817] flex flex-col items-center justify-center p-4 text-center">
        <div className="bg-red-500/10 p-4 rounded-full mb-4 ring-1 ring-red-500/50">
          <AlertTriangle className="w-8 h-8 text-red-500" />
        </div>
        <h1 className="text-xl font-bold text-white mb-2">Authentication Failed</h1>
        <p className="text-slate-400 max-w-md mb-4">
          Unable to connect to Clerk Authentication. This usually means the Publishable Key is incorrect or the domain is not whitelisted.
        </p>
        <div className="p-3 bg-black/40 rounded-lg font-mono text-xs text-slate-500 border border-white/10">
          Expected Key: pk_test_...ldiQ
        </div>
      </div>
    );
  }

  // ── Loading State ──
  if (!isLoaded) {
    return (
      <div className="min-h-screen bg-[#020617] flex flex-col items-center justify-center relative overflow-hidden">
        {/* Ambient glow */}
        <div className="absolute w-[300px] h-[300px] rounded-full bg-[radial-gradient(circle,rgba(255,215,0,0.06)_0%,transparent_70%)]" />

        {/* Orbital rings */}
        <div className="relative w-20 h-20 mb-8">
          <div className="absolute inset-0 border-2 border-transparent border-t-[#FFD700] rounded-full animate-spin" style={{ animationDuration: '1.2s' }} />
          <div className="absolute inset-2 border-2 border-transparent border-r-[#FFD700]/60 rounded-full animate-spin" style={{ animationDuration: '1.6s', animationDirection: 'reverse' }} />
          <div className="absolute inset-4 border-2 border-transparent border-b-[#FFD700]/30 rounded-full animate-spin" style={{ animationDuration: '2s' }} />
          <div className="absolute inset-6 rounded-full bg-[radial-gradient(circle,#FFD700_0%,transparent_70%)] opacity-40 animate-pulse" />
        </div>

        {/* Brand */}
        <h1 className="text-2xl font-serif text-white/90 tracking-tight mb-2">
          Orchestra <span className="text-[#FFD700]">AI</span>
        </h1>
        <p className="text-[11px] uppercase tracking-[0.2em] text-white/30 animate-pulse">
          Initializing Agents
        </p>
      </div>
    );
  }

  // ── Signed In → Dashboard ──
  if (isSignedIn) {
    return (
      <>
        <NotificationSystem />
        <Dashboard />
      </>
    );
  }

  // ── Public Pages (not signed in) ──
  return (
    <Routes>
      <Route element={<PublicLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/platform" element={<PlatformPage />} />
        <Route path="/solutions" element={<SolutionsPage />} />
        <Route path="/agents" element={<AgentsPage />} />
        <Route path="/founder" element={<FounderPage />} />
        <Route path="/contact" element={<ContactPage />} />
      </Route>
    </Routes>
  );
}

export default App;
