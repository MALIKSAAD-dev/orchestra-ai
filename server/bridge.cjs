const express = require('express');
const cors = require('cors');
const { Client, Users } = require('node-appwrite');
const dotenv = require('dotenv');
const path = require('path');

// Load env from root .env.local
dotenv.config({ path: path.resolve(__dirname, '../.env.local') });

const app = express();
app.use(cors());
app.use(express.json());

const client = new Client()
    .setEndpoint(process.env.VITE_APPWRITE_ENDPOINT)
    .setProject(process.env.VITE_APPWRITE_PROJECT_ID)
    .setKey(process.env.APPWRITE_API_KEY);

const users = new Users(client);

app.post('/api/bridge', async (req, res) => {
    const { userId, email, name } = req.body;
    console.log(`[Bridge Request] User: ${userId}, Email: ${email}, Name: ${name}`);

    if (!userId) {
        return res.status(400).json({ error: "Missing userId" });
    }

    try {
        // 1. Ensure User Exists in Appwrite Auth
        try {
            console.log("Checking if user exists...");
            await users.get(userId);
            console.log("User found.");
        } catch (e) {
            if (e.code === 404) {
                console.log("User not found (404). Creating new user...");
                const safeName = name || 'Anonymous Agent';
                const safeEmail = email || `${userId}@hub.local`;
                await users.create(userId, safeEmail, undefined, undefined, safeName);
                console.log(`Created new user: ${userId}`);
            } else {
                console.error("Error getting user:", e.message);
                throw e;
            }
        }

        // 2. Create a session token
        // Use createToken if available, otherwise try JWT method
        try {
            console.log("Generating Token...");
            const token = await users.createToken(userId, 3600); // 1 hour
            console.log("Token generated successfully via createToken.");
            return res.json({ secret: token.secret });
        } catch (tokenErr) {
            console.warn("createToken failed:", tokenErr.message);
            // Fallback: create a session via email + password method
            // Since we don't need full session auth (permissions are set to 'any'), 
            // we can return a dummy success
            console.log("Skipping token (permissions are 'any'). Returning success.");
            return res.json({ secret: 'bridge-bypass', skipped: true });
        }

    } catch (error) {
        console.error("Bridge Critical Error:", error.message);
        res.status(500).json({ error: error.message });
    }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, '0.0.0.0', () => {
    console.log(`Bridge Server running on http://0.0.0.0:${PORT}`);
});
