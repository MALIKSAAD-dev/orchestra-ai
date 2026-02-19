import { useState, useEffect } from 'react';
import { UserPlus, Users, Bell, Loader2, Check, X, MessageCircle } from 'lucide-react';

interface SocialPanelProps {
    onStartDM?: (userId: string) => void;
}
import { client, databases } from '../lib/appwrite';
import { useUser } from '@clerk/clerk-react';
import { Query, ID } from 'appwrite';
import { cn } from '../lib/utils';

const DB_ID = 'multi_agent_hub';
const COL_USERS = 'users';
const COL_REQUESTS = 'friend_requests';

interface AppwriteUser {
    $id: string;
    username: string;
    avatarUrl?: string;
    friends?: string[];
}

interface FriendRequest {
    $id: string;
    senderId: string;
    receiverId: string;
    status: 'pending' | 'accepted' | 'rejected';
}

export function SocialPanel({ onStartDM }: SocialPanelProps) {
    const { user } = useUser();
    const [suggestions, setSuggestions] = useState<AppwriteUser[]>([]);
    const [requests, setRequests] = useState<FriendRequest[]>([]);
    // const [friends, setFriends] = useState<AppwriteUser[]>([]); // Future use
    const [isLoading, setIsLoading] = useState(true);
    const [activeTab, setActiveTab] = useState<'suggestions' | 'requests'>('suggestions');

    // Fetch Data
    useEffect(() => {
        if (!user) return;

        const fetchData = async () => {
            setIsLoading(true);
            try {
                // 1. Get My User Doc to see current friends (auto-create if missing)
                let myDoc;
                try {
                    myDoc = await databases.getDocument(DB_ID, COL_USERS, user.id);
                } catch (docErr: any) {
                    if (docErr?.code === 404) {
                        console.log("User doc not found, creating...");
                        try {
                            myDoc = await databases.createDocument(DB_ID, COL_USERS, user.id, {
                                username: user.fullName || user.username || 'User',
                                avatarUrl: user.imageUrl || '',
                                friends: []
                            });
                        } catch (createErr: any) {
                            if (createErr?.code === 409) {
                                // Already created by another call (React StrictMode), just fetch it
                                myDoc = await databases.getDocument(DB_ID, COL_USERS, user.id);
                            } else {
                                throw createErr;
                            }
                        }
                    } else {
                        throw docErr;
                    }
                }
                const myFriendIds = myDoc.friends || [];

                // 2. Get Pending Requests (where I am receiver)
                const reqRes = await databases.listDocuments(DB_ID, COL_REQUESTS, [
                    Query.equal('receiverId', user.id),
                    Query.equal('status', 'pending')
                ]);
                // @ts-ignore
                setRequests(reqRes.documents);

                // 3. Get Suggestions (Users who are NOT me and NOT in my friends)
                // Note: deeply filtering 'not in array' is hard in simple queries, 
                // so we fetch top users and filter client side for MVP.
                const userRes = await databases.listDocuments(DB_ID, COL_USERS, [
                    Query.limit(20)
                ]);

                const filtered = userRes.documents.filter((u: any) =>
                    u.$id !== user.id && !myFriendIds.includes(u.$id)
                ) as unknown as AppwriteUser[];

                setSuggestions(filtered);

            } catch (e) {
                console.error("Social Fetch Error", e);
            } finally {
                setIsLoading(false);
            }
        };

        fetchData();

        // Realtime Subscription for Requests
        const unsub = client.subscribe(`databases.${DB_ID}.collections.${COL_REQUESTS}.documents`, (res) => {
            if (res.events.includes('create')) {
                const payload = res.payload as FriendRequest;
                if (payload.receiverId === user.id) {
                    setRequests(prev => [...prev, payload]);
                }
            }
        });

        return () => { unsub(); };
    }, [user]);

    const sendRequest = async (receiverId: string) => {
        if (!user) return;
        try {
            await databases.createDocument(DB_ID, COL_REQUESTS, ID.unique(), {
                senderId: user.id,
                receiverId: receiverId,
                status: 'pending'
            });
            // remove from suggestions locally
            setSuggestions(prev => prev.filter(u => u.$id !== receiverId));
            alert("Request Sent!");
        } catch (e) {
            console.error("Failed to send request", e);
        }
    };

    const handleRequest = async (reqId: string, senderId: string, accept: boolean) => {
        if (!user) return;
        try {
            // 1. Update Request Status
            await databases.updateDocument(DB_ID, COL_REQUESTS, reqId, {
                status: accept ? 'accepted' : 'rejected'
            });

            // 2. If Accepted, Update BOTH Users' friend lists (This should ideally be server side)
            if (accept) {
                // Add to My list
                const myDoc = await databases.getDocument(DB_ID, COL_USERS, user.id);
                const myFriends = myDoc.friends || [];
                await databases.updateDocument(DB_ID, COL_USERS, user.id, {
                    friends: [...myFriends, senderId]
                });

                // Add to Sender's list (Assuming we have permission or using server function)
                // NOTE: Client might fail here if we don't have write access to OTHER users.
                // For MVP, if we fail, we rely on the implementation plan's "Server Function" todo.
                // But let's try.
                try {
                    const senderDoc = await databases.getDocument(DB_ID, COL_USERS, senderId);
                    const senderFriends = senderDoc.friends || [];
                    await databases.updateDocument(DB_ID, COL_USERS, senderId, {
                        friends: [...senderFriends, user.id]
                    });
                } catch (err) {
                    console.warn("Could not update sender's friend list (RLS restriction). Need Server Function.");
                }
            }

            // Remove from local requests
            setRequests(prev => prev.filter(r => r.$id !== reqId));

        } catch (e) {
            console.error("Failed to handle request", e);
        }
    };

    return (
        <div className="w-80 border-l border-white/[0.04] bg-[#020617]/95 flex flex-col backdrop-blur-xl hidden lg:flex shadow-2xl">
            <div className="p-5 border-b border-white/[0.04] flex items-center justify-between">
                <span className="text-xs font-bold text-transparent bg-clip-text bg-gradient-to-r from-amber-200 to-yellow-500 uppercase tracking-widest drop-shadow-sm">Community</span>
                <div className="flex gap-2 p-1 rounded-xl bg-white/[0.03] border border-white/[0.04]">
                    <button
                        onClick={() => setActiveTab('suggestions')}
                        className={cn("p-1.5 rounded-lg transition-all", activeTab === 'suggestions' ? "bg-amber-500/20 text-amber-300 shadow-sm" : "text-slate-500 hover:text-white hover:bg-white/[0.05]")}
                    >
                        <Users className="w-4 h-4" />
                    </button>
                    <button
                        onClick={() => setActiveTab('requests')}
                        className={cn("p-1.5 rounded-lg transition-all relative", activeTab === 'requests' ? "bg-amber-500/20 text-amber-300 shadow-sm" : "text-slate-500 hover:text-white hover:bg-white/[0.05]")}
                    >
                        <Bell className="w-4 h-4" />
                        {requests.length > 0 && (
                            <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full animate-pulse shadow-[0_0_5px_currentColor]" />
                        )}
                    </button>
                </div>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-4 custom-scrollbar">
                {isLoading ? (
                    <div className="flex justify-center py-10"><Loader2 className="w-6 h-6 animate-spin text-amber-500/50" /></div>
                ) : (
                    <>
                        {activeTab === 'suggestions' && (
                            <div className="space-y-3">
                                <div className="text-[10px] text-slate-500 font-bold uppercase tracking-widest mb-2 px-1">Suggested</div>
                                {suggestions.map(u => (
                                    <div key={u.$id} className="flex items-center justify-between p-3 rounded-xl bg-white/[0.02] border border-white/[0.04] hover:bg-white/[0.04] hover:border-white/[0.08] transition-all group">
                                        <div className="flex items-center gap-3">
                                            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-slate-800 to-slate-900 border border-white/[0.08] flex items-center justify-center text-xs font-bold text-white shadow-inner">
                                                {u.username.substring(0, 2).toUpperCase()}
                                            </div>
                                            <div className="flex flex-col">
                                                <span className="text-sm font-semibold text-slate-200 group-hover:text-white transition-colors">{u.username}</span>
                                                <span className="text-[10px] text-slate-500">New User</span>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity">
                                            {onStartDM && (
                                                <button
                                                    onClick={() => onStartDM(u.$id)}
                                                    className="p-2 rounded-lg bg-white/[0.05] text-slate-400 hover:text-amber-300 hover:bg-amber-500/10 transition-all border border-transparent hover:border-amber-500/20"
                                                    title="Send DM"
                                                >
                                                    <MessageCircle className="w-3.5 h-3.5" />
                                                </button>
                                            )}
                                            <button
                                                onClick={() => sendRequest(u.$id)}
                                                className="p-2 rounded-lg bg-white/[0.05] text-slate-400 hover:text-emerald-300 hover:bg-emerald-500/10 transition-all border border-transparent hover:border-emerald-500/20"
                                                title="Add Friend"
                                            >
                                                <UserPlus className="w-3.5 h-3.5" />
                                            </button>
                                        </div>
                                    </div>
                                ))}
                                {suggestions.length === 0 && <div className="text-center text-xs text-slate-600 py-6 italic">No new suggestions</div>}
                            </div>
                        )}

                        {activeTab === 'requests' && (
                            <div className="space-y-3">
                                <div className="text-[10px] text-slate-500 font-bold uppercase tracking-widest mb-2 px-1">Pending</div>
                                {requests.map(req => (
                                    <div key={req.$id} className="p-3.5 rounded-xl bg-blue-500/5 border border-blue-500/10 hover:border-blue-500/20 transition-all">
                                        <div className="text-xs text-slate-300 mb-3 leading-relaxed">
                                            <span className="font-semibold text-blue-300">@{req.senderId}</span> wants to connect.
                                        </div>
                                        <div className="flex gap-2">
                                            <button
                                                onClick={() => handleRequest(req.$id, req.senderId, true)}
                                                className="flex-1 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5 transition-all shadow-lg shadow-blue-500/20"
                                            >
                                                <Check className="w-3.5 h-3.5" /> Accept
                                            </button>
                                            <button
                                                onClick={() => handleRequest(req.$id, req.senderId, false)}
                                                className="flex-1 py-2 bg-white/[0.05] hover:bg-white/[0.1] text-slate-400 hover:text-white rounded-lg text-xs font-medium flex items-center justify-center gap-1.5 transition-all"
                                            >
                                                <X className="w-3.5 h-3.5" /> Ignore
                                            </button>
                                        </div>
                                    </div>
                                ))}
                                {requests.length === 0 && <div className="text-center text-xs text-slate-600 py-6 italic">No pending requests</div>}
                            </div>
                        )}
                    </>
                )}
            </div>
        </div>
    );
}
