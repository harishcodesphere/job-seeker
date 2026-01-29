# Deployment Guide for Nexus Career Agent

This full-stack application consists of three parts:
1. **Frontend**: React (Vite)
2. **Backend**: Node.js (Express)
3. **AI Engine**: Ollama (Local LLM)

## 🚀 Option 1: Local Production Build (Recommended for Testing)

You can run the "production-optimized" version on your own machine.

1. **Build Frontend**:
   ```bash
   cd frontend
   npm run build
   ```
   This creates a `dist/` folder with optimized static files.

2. **Serve Full Stack**:
   We need to tell the Backend to serve the Frontend files.
   (See updated `server.js` logic below).

---

## ☁️ Option 2: Cloud Deployment

### 1. Deploy Frontend (Vercel / Netlify)
- Provide them the `frontend` folder.
- Build Command: `npm run build`
- Output Directory: `dist`
- **Environment Variable**: Set `VITE_API_URL` to your backend URL (e.g. `https://my-backend.render.com`).

### 2. Deploy Backend (Render / Railway / Heroku)
- Provide them the `backend` folder.
- **Problem**: Most free tiers (Render/Heroku) **CANNOT run Ollama** (it requires heavy RAM/GPU).
- **Solution**: You must host Ollama separately (e.g. on AWS EC2 or a dedicated AI host) OR use a cloud API (OpenAI/Anthropic) instead of local Ollama for the cloud version.

### 3. API Modification for Cloud
If you deploy to the cloud, you must update `frontend/src/App.jsx` to point to your live backend domain instead of `localhost`.

## ⚠️ Critical Note on AI (Ollama)
Since this app relies on **Ollama (Local AI)**, deploying it to a standard web server **will break the AI features** unless that server also runs Ollama. 

**Easiest Path**: Keep running it locally (`npm run dev`) or rent a GPU server (Lambda Labs / AWS) to host the full stack.
