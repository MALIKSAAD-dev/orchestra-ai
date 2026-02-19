import { UserButton, useUser } from "@clerk/clerk-react";
import { useEffect, useState } from "react";
import { Loader2, Hash, Plus, Users, Menu, X, MessageCircle, UsersRound, User2, Microscope, Terminal, LineChart, Target, ChefHat, Clapperboard, Drama, Dumbbell, BookOpen, BrainCircuit } from "lucide-react";
import { ChatInterface } from "./ChatInterface";
import { SocialPanel } from "./SocialPanel";
import { databases } from "../lib/appwrite";
import { Query, ID } from "appwrite";

const DB_ID = 'multi_agent_hub';
const COL_CHANNELS = 'channels';
const COL_USERS = 'users';

const AGENT_LIST = [
    { name: 'Researcher', icon: Microscope, color: 'text-cyan-400', bg: 'bg-cyan-500/10 border-cyan-500/20 shadow-[0_0_10px_rgba(34,211,238,0.2)]' },
    { name: 'Coder', icon: Terminal, color: 'text-emerald-400', bg: 'bg-emerald-500/10 border-emerald-500/20 shadow-[0_0_10px_rgba(52,211,153,0.2)]' },
    { name: 'Analyst', icon: LineChart, color: 'text-orange-400', bg: 'bg-orange-500/10 border-orange-500/20 shadow-[0_0_10px_rgba(251,146,60,0.2)]' },
    { name: 'Critic', icon: Target, color: 'text-red-400', bg: 'bg-red-500/10 border-red-500/20 shadow-[0_0_10px_rgba(248,113,113,0.2)]' },
    { name: 'Chef', icon: ChefHat, color: 'text-yellow-400', bg: 'bg-yellow-500/10 border-yellow-500/20 shadow-[0_0_10px_rgba(250,204,21,0.2)]' },
    { name: 'MovieBuff', icon: Clapperboard, color: 'text-purple-400', bg: 'bg-purple-500/10 border-purple-500/20 shadow-[0_0_10px_rgba(192,132,252,0.2)]' },
    { name: 'Comedian', icon: Drama, color: 'text-pink-400', bg: 'bg-pink-500/10 border-pink-500/20 shadow-[0_0_10px_rgba(244,114,182,0.2)]' },
    { name: 'FitCoach', icon: Dumbbell, color: 'text-rose-400', bg: 'bg-rose-500/10 border-rose-500/20 shadow-[0_0_10px_rgba(251,113,133,0.2)]' },
    { name: 'Storyteller', icon: BookOpen, color: 'text-indigo-400', bg: 'bg-indigo-500/10 border-indigo-500/20 shadow-[0_0_10px_rgba(129,140,248,0.2)]' },
    { name: 'Advisor', icon: BrainCircuit, color: 'text-teal-400', bg: 'bg-teal-500/10 border-teal-500/20 shadow-[0_0_10px_rgba(45,212,191,0.2)]' },
];

interface Channel {
    $id: string;
    type: 'general' | 'dm' | 'group';
    name: string;
    members: string[];
    createdBy: string;
    icon?: string;
}

interface AppUser {
    $id: string;
    username: string;
    avatarUrl?: string;
    friends?: string[];
}

export function Dashboard() {
    const { user } = useUser();
    const [status, setStatus] = useState("Connecting...");
    const [showSocial, setShowSocial] = useState(false);
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const [selectedChannel, setSelectedChannel] = useState('general');
    const [channels, setChannels] = useState<Channel[]>([]);
    const [onlineUsers, setOnlineUsers] = useState<AppUser[]>([]);
    const [showCreateGroup, setShowCreateGroup] = useState(false);
    const [showProfilePopup, setShowProfilePopup] = useState<AppUser | null>(null);
    const [groupName, setGroupName] = useState('');
    const [groupMembers, setGroupMembers] = useState<string[]>([]);
    const [groupAgents, setGroupAgents] = useState<string[]>([]);
    const [isCreatingGroup, setIsCreatingGroup] = useState(false);

    useEffect(() => {
        setTimeout(() => setStatus("Syncing..."), 800);
        setTimeout(() => setStatus("Ready"), 2000);
    }, []);

    // Load channels + users
    useEffect(() => {
        if (!user) return;
        loadChannels();
        loadUsers();
    }, [user]);

    const loadChannels = async () => {
        try {
            const res = await databases.listDocuments(DB_ID, COL_CHANNELS, [Query.limit(50)]);
            setChannels(res.documents as unknown as Channel[]);
        } catch (e) {
            console.error("Failed to load channels", e);
        }
    };

    const loadUsers = async () => {
        try {
            const res = await databases.listDocuments(DB_ID, COL_USERS, [Query.limit(50)]);
            setOnlineUsers(res.documents.filter((u: any) => u.$id !== user?.id) as unknown as AppUser[]);
        } catch (e) {
            console.error("Failed to load users", e);
        }
    };

    // Start DM with a user
    const startDM = async (otherUser: AppUser) => {
        if (!user) return;
        // Check if DM already exists
        const existing = channels.find(c =>
            c.type === 'dm' &&
            c.members.includes(user.id) &&
            c.members.includes(otherUser.$id)
        );
        if (existing) {
            setSelectedChannel(existing.$id);
            setShowProfilePopup(null);
            setSidebarOpen(false);
            return;
        }
        // Create new DM channel
        try {
            const dmChannel = await databases.createDocument(DB_ID, COL_CHANNELS, ID.unique(), {
                type: 'dm',
                name: `${user.fullName || user.username || 'User'} & ${otherUser.username}`,
                members: [user.id, otherUser.$id],
                createdBy: user.id,
                icon: '💬'
            });
            setChannels(prev => [...prev, dmChannel as unknown as Channel]);
            setSelectedChannel(dmChannel.$id);
            setShowProfilePopup(null);
            setSidebarOpen(false);
        } catch (e) {
            console.error("Failed to create DM", e);
        }
    };

    // Create group
    const createGroup = async () => {
        if (!user || !groupName.trim()) return;
        setIsCreatingGroup(true);
        try {
            const grp = await databases.createDocument(DB_ID, COL_CHANNELS, ID.unique(), {
                type: 'group',
                name: groupName.trim(),
                members: [user.id, ...groupMembers, ...groupAgents],
                createdBy: user.id,
                icon: '👥'
            });
            setChannels(prev => [...prev, grp as unknown as Channel]);
            setSelectedChannel(grp.$id);
            setShowCreateGroup(false);
            setGroupName('');
            setGroupMembers([]);
            setGroupAgents([]);
            setSidebarOpen(false);
        } catch (e) {
            console.error("Failed to create group", e);
        } finally {
            setIsCreatingGroup(false);
        }
    };

    const getChannelDisplayName = (ch: Channel) => {
        if (ch.type === 'dm' && user) {
            // Show the other person's name
            const otherMember = ch.members.find(m => m !== user.id);
            const otherUser = onlineUsers.find(u => u.$id === otherMember);
            return otherUser?.username || 'DM';
        }
        return ch.name;
    };

    const dmChannels = channels.filter(c => c.type === 'dm' && c.members.includes(user?.id || ''));
    const groupChannels = channels.filter(c => c.type === 'group' && c.members.includes(user?.id || ''));

    return (
        <div className="h-screen flex flex-col relative overflow-hidden bg-[#0a0e1a]">
            {/* Ambient Background */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden">
                <div className="absolute top-[-20%] left-[-15%] w-[800px] h-[800px] bg-amber-900/5 rounded-full blur-[150px] animate-pulse" style={{ animationDuration: '8s' }} />
                <div className="absolute bottom-[-20%] right-[-15%] w-[800px] h-[800px] bg-blue-900/5 rounded-full blur-[150px] animate-pulse" style={{ animationDuration: '10s' }} />
                <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-10 brightness-100 contrast-150 mix-blend-overlay"></div>
            </div>

            {/* ─── Top Bar ─── */}
            <header className="h-[60px] shrink-0 border-b border-white/[0.04] flex items-center justify-between px-6 z-30 bg-[#020617]/80 backdrop-blur-xl">
                <div className="flex items-center gap-3">
                    <button
                        onClick={() => setSidebarOpen(!sidebarOpen)}
                        className="md:hidden w-8 h-8 rounded-lg bg-white/[0.04] border border-white/[0.06] flex items-center justify-center text-slate-400 hover:text-white transition-colors"
                    >
                        {sidebarOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
                    </button>
                    <div className="relative group cursor-pointer">
                        <div className="w-9 h-9 rounded-xl bg-white/[0.03] border border-white/[0.1] flex items-center justify-center text-white text-xs font-bold shadow-2xl transition-transform group-hover:scale-105">
                            <span className="bg-gradient-to-br from-amber-200 to-yellow-500 bg-clip-text text-transparent">M</span>
                        </div>
                        <div className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-emerald-500 border-2 border-[#020617] animate-pulse" />
                    </div>
                    <div className="hidden sm:block">
                        <div className="text-sm font-playfair font-bold text-white tracking-wide">
                            MultiAgent<span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-200 to-yellow-500 italic">Hub</span>
                        </div>
                    </div>
                </div>

                <div className="flex items-center gap-2 md:gap-3">
                    <div className="hidden md:flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.04] border border-white/[0.06] text-[10px] font-mono text-slate-500">
                        {status !== "Ready" && <Loader2 className="w-3 h-3 animate-spin text-blue-400" />}
                        {status === "Ready" ? (
                            <span className="flex items-center gap-1.5">
                                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                                <span className="text-emerald-400">ONLINE</span>
                            </span>
                        ) : (
                            <span className="text-amber-400">{status.toUpperCase()}</span>
                        )}
                    </div>
                    <button
                        onClick={() => setShowSocial(!showSocial)}
                        className="hidden md:flex w-8 h-8 rounded-lg bg-white/[0.04] border border-white/[0.06] items-center justify-center text-slate-400 hover:text-white hover:bg-white/[0.08] transition-all"
                    >
                        <Users className="w-4 h-4" />
                    </button>
                    <UserButton afterSignOutUrl="/" />
                </div>
            </header>

            {/* ─── Main Body ─── */}
            <div className="flex-1 flex min-h-0 z-10 relative">

                {/* Mobile Sidebar Backdrop */}
                {sidebarOpen && (
                    <div
                        className="md:hidden fixed inset-0 bg-black/60 backdrop-blur-sm z-30"
                        onClick={() => setSidebarOpen(false)}
                    />
                )}

                {/* ═══ Left Sidebar ═══ */}
                <aside className={`
                    w-[260px] shrink-0 border-r border-white/[0.06] bg-[#0d1117]/95 flex flex-col backdrop-blur-xl z-40 overflow-hidden
                    fixed md:relative top-[60px] md:top-0 bottom-0 left-0
                    transition-transform duration-200 ease-out
                    ${sidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
                `}>
                    {/* ── #general channel ── */}
                    <div className="p-3 shrink-0">
                        <div className="flex items-center justify-between mb-2 px-1">
                            <span className="text-[10px] font-semibold text-slate-500 uppercase tracking-[0.15em]">Channels</span>
                            <button
                                onClick={() => setShowCreateGroup(true)}
                                className="w-5 h-5 rounded flex items-center justify-center text-slate-500 hover:text-white hover:bg-white/10 transition-colors"
                                title="Create Group"
                            >
                                <Plus className="w-3.5 h-3.5" />
                            </button>
                        </div>
                        <div className="space-y-1">
                            <button
                                onClick={() => { setSelectedChannel('general'); setSidebarOpen(false); }}
                                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-[13px] font-medium cursor-pointer transition-all ${selectedChannel === 'general'
                                    ? 'bg-amber-500/10 border border-amber-500/20 text-amber-200 shadow-[0_0_15px_rgba(245,158,11,0.1)]'
                                    : 'text-slate-400 hover:bg-white/[0.03] hover:text-slate-200 border border-transparent'
                                    }`}
                            >
                                <Hash className={`w-4 h-4 ${selectedChannel === 'general' ? 'text-amber-400' : 'text-slate-500'}`} />
                                general
                                {selectedChannel === 'general' && (
                                    <div className="ml-auto w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse shadow-[0_0_8px_rgba(251,191,36,0.5)]" />
                                )}
                            </button>
                        </div>
                    </div>

                    {/* ── DM Channels ── */}
                    {dmChannels.length > 0 && (
                        <>
                            <div className="h-px bg-white/[0.04] mx-3" />
                            <div className="p-3 shrink-0">
                                <div className="flex items-center justify-between mb-2 px-1">
                                    <span className="text-[10px] font-semibold text-slate-500 uppercase tracking-[0.15em]">
                                        <MessageCircle className="w-3 h-3 inline mr-1 -mt-0.5" />
                                        Direct Messages
                                    </span>
                                </div>
                                <div className="space-y-0.5">
                                    {dmChannels.map(ch => (
                                        <button
                                            key={ch.$id}
                                            onClick={() => { setSelectedChannel(ch.$id); setSidebarOpen(false); }}
                                            className={`w-full flex items-center gap-2 px-2.5 py-2 rounded-lg text-[12px] font-medium cursor-pointer transition-all ${selectedChannel === ch.$id
                                                ? 'bg-purple-500/10 border border-purple-500/15 text-purple-300'
                                                : 'text-slate-400 hover:bg-white/[0.04] border border-transparent'
                                                }`}
                                        >
                                            <span className="text-sm">💬</span>
                                            <span className="truncate">{getChannelDisplayName(ch)}</span>
                                            {selectedChannel === ch.$id && (
                                                <div className="ml-auto w-1.5 h-1.5 rounded-full bg-purple-400 animate-pulse" />
                                            )}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </>
                    )}

                    {/* ── Group Channels ── */}
                    {groupChannels.length > 0 && (
                        <>
                            <div className="h-px bg-white/[0.04] mx-3" />
                            <div className="p-3 shrink-0">
                                <div className="flex items-center justify-between mb-2 px-1">
                                    <span className="text-[10px] font-semibold text-slate-500 uppercase tracking-[0.15em]">
                                        <UsersRound className="w-3 h-3 inline mr-1 -mt-0.5" />
                                        Groups
                                    </span>
                                </div>
                                <div className="space-y-1">
                                    {groupChannels.map(ch => (
                                        <button
                                            key={ch.$id}
                                            onClick={() => { setSelectedChannel(ch.$id); setSidebarOpen(false); }}
                                            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-[13px] font-medium cursor-pointer transition-all ${selectedChannel === ch.$id
                                                ? 'bg-amber-500/10 border border-amber-500/20 text-amber-200 shadow-[0_0_15px_rgba(245,158,11,0.1)]'
                                                : 'text-slate-400 hover:bg-white/[0.03] hover:text-slate-200 border border-transparent'
                                                }`}
                                        >
                                            <span className="text-sm">👥</span>
                                            <span className="truncate">{ch.name}</span>
                                            {selectedChannel === ch.$id && (
                                                <div className="ml-auto w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse shadow-[0_0_8px_rgba(251,191,36,0.5)]" />
                                            )}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </>
                    )}

                    <div className="h-px bg-white/[0.04] mx-3" />

                    {/* ── Agents ── */}
                    <div className="flex-1 min-h-0 overflow-y-auto p-3 custom-scrollbar">
                        <div className="flex items-center justify-between mb-2 px-1">
                            <span className="text-[10px] font-semibold text-slate-500 uppercase tracking-[0.15em]">
                                Agents — {AGENT_LIST.length}
                            </span>
                            <span className="text-[9px] text-emerald-500 font-medium">All online</span>
                        </div>
                        <div className="space-y-1">
                            {AGENT_LIST.map((agent, i) => (
                                <div
                                    key={agent.name}
                                    className="group flex items-center gap-3 px-3 py-2 rounded-xl hover:bg-white/[0.03] cursor-pointer transition-all animate-slideIn border border-transparent hover:border-white/[0.05]"
                                    style={{ animationDelay: `${i * 30}ms` }}
                                    onClick={() => setSidebarOpen(false)}
                                >
                                    <div className={`w-8 h-8 rounded-lg ${agent.bg} flex items-center justify-center shrink-0 transition-transform group-hover:scale-110 shadow-sm border`}>
                                        <agent.icon className={`w-4 h-4 ${agent.color}`} />
                                    </div>
                                    <span className="text-[12px] font-medium text-slate-400 group-hover:text-amber-100 truncate transition-colors">
                                        {agent.name}
                                    </span>
                                    <div className="ml-auto w-1.5 h-1.5 rounded-full bg-emerald-500/50 shrink-0 shadow-[0_0_5px_rgba(16,185,129,0.3)]" />
                                </div>
                            ))}
                        </div>

                        {/* ── Online Users ── */}
                        {onlineUsers.length > 0 && (
                            <>
                                <div className="h-px bg-white/[0.04] my-3" />
                                <div className="flex items-center justify-between mb-2 px-1">
                                    <span className="text-[10px] font-semibold text-slate-500 uppercase tracking-[0.15em]">
                                        People — {onlineUsers.length}
                                    </span>
                                </div>
                                <div className="space-y-0.5">
                                    {onlineUsers.map(u => (
                                        <div
                                            key={u.$id}
                                            className="group flex items-center gap-2.5 px-2.5 py-[7px] rounded-lg hover:bg-white/[0.04] cursor-pointer transition-all"
                                            onClick={() => setShowProfilePopup(u)}
                                        >
                                            <div className="w-7 h-7 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-500 flex items-center justify-center text-[10px] font-bold text-white shrink-0">
                                                {u.username.substring(0, 2).toUpperCase()}
                                            </div>
                                            <span className="text-[12px] font-medium text-slate-400 group-hover:text-slate-200 truncate transition-colors">
                                                {u.username}
                                            </span>
                                            <div className="ml-auto w-1.5 h-1.5 rounded-full bg-emerald-500/70 shrink-0" />
                                        </div>
                                    ))}
                                </div>
                            </>
                        )}
                    </div>

                    {/* User profile card */}
                    <div className="p-3 shrink-0 border-t border-white/[0.04]">
                        <div className="flex items-center gap-2.5 px-2 py-1.5">
                            <img src={user?.imageUrl} alt="" className="w-8 h-8 rounded-full ring-2 ring-white/10" />
                            <div className="min-w-0 flex-1">
                                <div className="text-[12px] font-semibold text-white truncate">
                                    {user?.fullName || user?.username || 'User'}
                                </div>
                                <div className="text-[10px] text-emerald-400">Online</div>
                            </div>
                        </div>
                    </div>
                </aside>

                {/* ═══ Chat Area ═══ */}
                <main className="flex-1 flex flex-col min-w-0 min-h-0">
                    <ChatInterface
                        channelId={selectedChannel}
                        onToggleSidebar={() => setSidebarOpen(!sidebarOpen)}
                    />
                </main>

                {/* ═══ Right Social Panel ═══ */}
                {showSocial && (
                    <div className="hidden md:block w-[280px] shrink-0 border-l border-white/[0.06] animate-slideIn">
                        <SocialPanel onStartDM={(userId: string) => {
                            const u = onlineUsers.find(x => x.$id === userId);
                            if (u) startDM(u);
                        }} />
                    </div>
                )}
            </div>

            {/* ═══ Profile Popup ═══ */}
            {showProfilePopup && (
                <div
                    className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm"
                    onClick={() => setShowProfilePopup(null)}
                >
                    <div
                        className="bg-[#151b28] border border-white/[0.08] rounded-2xl p-5 w-[300px] shadow-2xl animate-fadeInUp"
                        onClick={e => e.stopPropagation()}
                    >
                        <div className="flex items-center gap-3 mb-4">
                            <div className="w-14 h-14 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-500 flex items-center justify-center text-xl font-bold text-white">
                                {showProfilePopup.username.substring(0, 2).toUpperCase()}
                            </div>
                            <div>
                                <div className="text-sm font-bold text-white">{showProfilePopup.username}</div>
                                <div className="flex items-center gap-1 text-[10px] text-emerald-400">
                                    <div className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                                    Online
                                </div>
                            </div>
                        </div>

                        <div className="space-y-2">
                            <button
                                onClick={() => startDM(showProfilePopup)}
                                className="w-full py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-[12px] font-semibold flex items-center justify-center gap-2 transition-all"
                            >
                                <MessageCircle className="w-4 h-4" />
                                Send Message
                            </button>
                            <button
                                onClick={() => setShowProfilePopup(null)}
                                className="w-full py-2.5 rounded-xl bg-white/[0.05] border border-white/[0.08] text-[12px] font-medium text-slate-400 hover:text-white hover:bg-white/[0.08] flex items-center justify-center gap-2 transition-all"
                            >
                                <User2 className="w-4 h-4" />
                                View Profile
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* ═══ Create Group Modal ═══ */}
            {showCreateGroup && (
                <div
                    className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm"
                    onClick={() => setShowCreateGroup(false)}
                >
                    <div
                        className="bg-[#151b28] border border-white/[0.08] rounded-2xl p-5 w-[380px] max-h-[80vh] overflow-y-auto shadow-2xl animate-fadeInUp"
                        onClick={e => e.stopPropagation()}
                    >
                        <h3 className="text-sm font-bold text-white mb-1">Create Group</h3>
                        <p className="text-[11px] text-slate-500 mb-4">Add humans and AI agents to your group chat</p>

                        {/* Group name */}
                        <input
                            type="text"
                            value={groupName}
                            onChange={e => setGroupName(e.target.value)}
                            placeholder="Group name..."
                            className="w-full bg-white/[0.04] border border-white/[0.06] rounded-xl py-2.5 px-3 text-[12px] text-white placeholder:text-slate-600 focus:outline-none focus:ring-1 focus:ring-blue-500/30 mb-3"
                        />

                        {/* Select Humans */}
                        <div className="mb-3">
                            <div className="text-[10px] text-slate-500 font-mono uppercase tracking-wider mb-2">
                                <Users className="w-3 h-3 inline mr-1 -mt-0.5" /> People
                            </div>
                            <div className="space-y-1 max-h-[120px] overflow-y-auto">
                                {onlineUsers.map(u => (
                                    <label key={u.$id} className="flex items-center gap-2 px-2.5 py-2 rounded-lg bg-white/[0.02] hover:bg-white/[0.04] cursor-pointer transition-colors">
                                        <input
                                            type="checkbox"
                                            checked={groupMembers.includes(u.$id)}
                                            onChange={e => {
                                                if (e.target.checked) setGroupMembers(p => [...p, u.$id]);
                                                else setGroupMembers(p => p.filter(id => id !== u.$id));
                                            }}
                                            className="w-3.5 h-3.5 rounded accent-blue-500"
                                        />
                                        <div className="w-6 h-6 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-500 flex items-center justify-center text-[9px] font-bold text-white">
                                            {u.username.substring(0, 2).toUpperCase()}
                                        </div>
                                        <span className="text-[12px] text-slate-300">{u.username}</span>
                                    </label>
                                ))}
                                {onlineUsers.length === 0 && (
                                    <div className="text-[11px] text-slate-600 text-center py-2">No other users yet</div>
                                )}
                            </div>
                        </div>

                        {/* Select Agents */}
                        <div className="mb-4">
                            <div className="text-[10px] text-slate-500 font-mono uppercase tracking-wider mb-2">
                                🤖 AI Agents
                            </div>
                            <div className="space-y-1 max-h-[160px] overflow-y-auto">
                                {AGENT_LIST.map(a => (
                                    <label key={a.name} className="flex items-center gap-2 px-2.5 py-2 rounded-lg bg-white/[0.02] hover:bg-white/[0.04] cursor-pointer transition-colors">
                                        <input
                                            type="checkbox"
                                            checked={groupAgents.includes(a.name)}
                                            onChange={e => {
                                                if (e.target.checked) setGroupAgents(p => [...p, a.name]);
                                                else setGroupAgents(p => p.filter(n => n !== a.name));
                                            }}
                                            className="w-3.5 h-3.5 rounded accent-emerald-500"
                                        />
                                        <div className={`w-5 h-5 rounded ${a.bg} flex items-center justify-center`}>
                                            <a.icon className={`w-3 h-3 ${a.color}`} />
                                        </div>
                                        <span className="text-[12px] text-slate-300">{a.name}</span>
                                    </label>
                                ))}
                            </div>
                        </div>

                        {/* Actions */}
                        <div className="flex gap-2">
                            <button
                                onClick={() => setShowCreateGroup(false)}
                                className="flex-1 py-2.5 rounded-xl bg-white/[0.05] border border-white/[0.08] text-[12px] font-medium text-slate-400 hover:text-white hover:bg-white/[0.08] transition-all"
                            >
                                Cancel
                            </button>
                            <button
                                onClick={createGroup}
                                disabled={!groupName.trim() || isCreatingGroup}
                                className="flex-1 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 text-[12px] font-semibold text-white hover:shadow-lg hover:shadow-blue-500/20 transition-all disabled:opacity-40 flex items-center justify-center gap-1.5"
                            >
                                {isCreatingGroup ? <Loader2 className="w-3 h-3 animate-spin" /> : <Plus className="w-3.5 h-3.5" />}
                                Create
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
