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
      <div className="min-h-screen bg-[#020817] flex flex-col items-center justify-center">
        <div className="w-12 h-12 border-4 border-blue-600/30 border-t-blue-500 rounded-full animate-spin mb-4" />
        <div className="text-blue-500 font-medium animate-pulse">Initializing Neural Link...</div>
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
