import { Client, Users, ID } from 'node-appwrite';

const client = new Client()
    .setEndpoint(process.env.VITE_APPWRITE_ENDPOINT!)
    .setProject(process.env.VITE_APPWRITE_PROJECT_ID!)
    .setKey(process.env.APPWRITE_API_KEY!);

const users = new Users(client);

export async function createOrGetUser(clerkUserId: string, email: string, name: string) {
    try {
        // Try to get the user
        const user = await users.get(clerkUserId);
        return user;
    } catch (error: any) {
        if (error.code === 404) {
            // User doesn't exist, create them
            // We use Clerk ID as the Appwrite Document ID
            return await users.create(
                clerkUserId,
                email,
                undefined, // Phone
                undefined, // Password
                name
            );
        }
        throw error;
    }
}

export async function createAppwriteSession(userId: string) {
    // Create a custom token for the user
    // In a real function we would use CreateSession, but with API Key we use CreateToken
    // For Client SDK usage, we need a Session.
    // However, the Node SDK 'users.createSession' creates a session for the API, not a JWT for the client.
    // The correct pattern for Client SDK auth from Server is 'users.createToken(userId)'.
    // The client then uses 'account.createSession(userId, secret)'.

    const token = await users.createToken(userId, 60 * 60); // 1 hour expiry
    return token.secret;
}
