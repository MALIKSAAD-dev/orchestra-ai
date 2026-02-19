import express from 'express';
import cors from 'cors';
import { Client, Users } from 'node-appwrite';
import dotenv from 'dotenv';
import path from 'path';

// Load env from root .env.local
dotenv.config({ path: path.resolve(__dirname, '../../.env.local') });

const app = express();
app.use(cors());
app.use(express.json());

const client = new Client()
    .setEndpoint(process.env.VITE_APPWRITE_ENDPOINT!)
    .setProject(process.env.VITE_APPWRITE_PROJECT_ID!)
    .setKey(process.env.APPWRITE_API_KEY!);

const users = new Users(client);

app.post('/api/bridge', async (req, res) => {
    const { userId, email, name } = req.body;
    console.log(`Bridging User: ${userId}`);

    try {
        // 1. Ensure User Exists
        try {
            await users.get(userId);
        } catch (e: any) {
            if (e.code === 404) {
                await users.create(userId, email, undefined, undefined, name);
                console.log(`Created new user: ${userId}`);
            } else {
                throw e;
            }
        }

        // 2. Create Session Token
        const token = await users.createToken(userId, 60 * 60); // 1 hour

        res.json({ secret: token.secret });

    } catch (error: any) {
        console.error("Bridge Error:", error);
        res.status(500).json({ error: error.message });
    }
});

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Bridge Server running on http://localhost:${PORT}`);
});
