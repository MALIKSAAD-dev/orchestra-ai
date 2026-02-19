import { useEffect } from 'react';
import { Toaster, toast } from 'sonner';
import { client } from '../lib/appwrite';
import { useUser } from '@clerk/clerk-react';

const DB_ID = 'multi_agent_hub';
const COL_MESSAGES = 'messages';
const COL_REQUESTS = 'friend_requests';

export function NotificationSystem() {
    const { user } = useUser();

    useEffect(() => {
        if (!user) return;

        console.log("Initializing Notification System...");

        const unsub = client.subscribe([
            `databases.${DB_ID}.collections.${COL_MESSAGES}.documents`,
            `databases.${DB_ID}.collections.${COL_REQUESTS}.documents`
        ], (res) => {
            if (res.events.includes('databases.*.collections.*.documents.*.create')) {
                const payload = res.payload as any;

                // 1. Friend Requests
                if (payload.collectionId === COL_REQUESTS && payload.receiverId === user.id) {
                    toast.info(`New Friend Request from ${payload.senderId}`, {
                        action: {
                            label: 'View',
                            onClick: () => console.log('View Request') // Ideally open Social Panel
                        }
                    });
                    new Audio('/notification.mp3').play().catch(() => { }); // Simple sound attempt
                }

                // 2. Messages (AI or User)
                if (payload.collectionId === COL_MESSAGES) {
                    // Notify if: 
                    // a) It's NOT from me
                    // b) It's addressed to me (future logic) or generic chat
                    if (payload.senderId !== user.id) {
                        const senderName = payload.agentName || payload.senderId;
                        toast.success(`${senderName}: ${payload.content.substring(0, 30)}...`);
                    }
                }
            }
        });

        return () => {
            unsub();
        };
    }, [user]);

    return (
        <Toaster position="top-right" theme="dark" richColors />
    );
}
