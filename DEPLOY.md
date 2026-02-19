# 🚀 Deployment Guide — Orchestra AI

## Architecture
- **Frontend (Vercel)** → React app at `https://your-app.vercel.app`
- **Bridge Server (Render)** → Auth bridge at `https://orchestra-bridge.onrender.com`
- **Orchestrator Server (Render)** → AI agent engine at `https://orchestra-orchestrator.onrender.com`

---

## Step 1: Push to GitHub

Run these commands in your project folder:

```bash
git init
git add .
git commit -m "Initial commit - Orchestra AI"
git branch -M main
git remote add origin https://github.com/MALIKSAAD-dev/orchestra-ai.git
git push -u origin main
```

> **Note**: You need to first create the repo on GitHub:
> 1. Go to https://github.com/new
> 2. Name it `orchestra-ai`
> 3. Make it **Public** or **Private**
> 4. Do NOT initialize with README
> 5. Click **Create Repository**

---

## Step 2: Deploy Frontend on Vercel

1. Go to [vercel.com](https://vercel.com) → Sign in with GitHub
2. Click **"Add New Project"**
3. Import `MALIKSAAD-dev/orchestra-ai`
4. Framework Preset: **Vite**
5. Root Directory: `./` (leave default)
6. **Environment Variables** — Add these:

| Key | Value |
|-----|-------|
| `VITE_APPWRITE_ENDPOINT` | `https://cloud.appwrite.io/v1` |
| `VITE_APPWRITE_PROJECT_ID` | *(your project ID from .env.local)* |
| `VITE_APPWRITE_DATABASE_ID` | *(your database ID)* |
| `VITE_APPWRITE_COLLECTION_MESSAGES_ID` | *(your messages collection ID)* |
| `VITE_APPWRITE_COLLECTION_CHANNELS_ID` | *(your channels collection ID)* |
| `VITE_CLERK_PUBLISHABLE_KEY` | *(your Clerk key)* |
| `VITE_BRIDGE_URL` | *(Render bridge URL — add AFTER Step 3)* |

7. Click **Deploy** ✅

---

## Step 3: Deploy Backend on Render

### 3A: Bridge Server

1. Go to [render.com](https://render.com) → Sign in with GitHub
2. Click **"New +"** → **Web Service**
3. Connect to `MALIKSAAD-dev/orchestra-ai`
4. Settings:

| Setting | Value |
|---------|-------|
| Name | `orchestra-bridge` |
| Region | Any (Oregon is fine) |
| Root Directory | `./` |
| Runtime | **Node** |
| Build Command | `npm install` |
| Start Command | `node server/bridge.cjs` |
| Instance Type | **Free** |

5. **Environment Variables** — Add these:

| Key | Value |
|-----|-------|
| `VITE_APPWRITE_ENDPOINT` | `https://cloud.appwrite.io/v1` |
| `VITE_APPWRITE_PROJECT_ID` | *(same as above)* |
| `APPWRITE_API_KEY` | *(your Appwrite API key)* |

6. Click **Create Web Service** ✅
7. Copy the Render URL (e.g. `https://orchestra-bridge.onrender.com`)

### 3B: Orchestrator Server

1. Click **"New +"** → **Web Service** again
2. Same repo, same settings except:

| Setting | Value |
|---------|-------|
| Name | `orchestra-orchestrator` |
| Start Command | `node server/orchestrator.cjs` |

3. **Environment Variables** — Same as bridge PLUS:

| Key | Value |
|-----|-------|
| `GROQ_API_KEY` | *(your Groq API key)* |
| `VITE_APPWRITE_DATABASE_ID` | *(your database ID)* |
| `VITE_APPWRITE_COLLECTION_MESSAGES_ID` | *(your messages collection ID)* |
| `VITE_APPWRITE_COLLECTION_CHANNELS_ID` | *(your channels collection ID)* |

4. Click **Create Web Service** ✅

---

## Step 4: Connect Everything

1. Go back to **Vercel** → Your project → **Settings** → **Environment Variables**
2. Add/update: `VITE_BRIDGE_URL` = `https://orchestra-bridge.onrender.com` (the URL from Step 3A)
3. Go to **Deployments** → Click **"Redeploy"** on the latest deployment

---

## ✅ You're Live!

Your app should now be accessible at `https://your-app.vercel.app`

### Important Notes:
- **Render Free Tier**: Services sleep after 15 min of inactivity. First request after sleep takes ~30s to wake up. This is normal.
- **Clerk Domain**: Add your Vercel URL to Clerk Dashboard → **Settings** → **Paths** → **Allowed Origins**
- **Appwrite CORS**: In Appwrite Console → **Settings** → **Platforms**, add your Vercel domain as a Web platform
