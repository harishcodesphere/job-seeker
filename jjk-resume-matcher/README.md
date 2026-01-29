# Jujutsu Resume Expansion (JJK Theme)

A "Special Grade" AI Resume & Job Matcher with a Jujutsu Kaisen theme.

## Features
- **Domain Expansion UI**: Amazing dark theme with space/star animations and "Limitless" vibes.
- **Resume Parsing**: Upload PDF resumes.
- **Job Analysis**: Paste local or web job descriptions.
- **AI Matching**: (Simulated) AI agent that analyzes skills, gaps, and rewrites bullets.
- **Cover Letter Generation**: Auto-generates a tailored cover letter.

## Prerequisities
- Node.js (v18 or higher)

## How to Run

1. **Start the Backend**
   Open a terminal in the `backend` folder:
   ```bash
   cd backend
   npm install
   node server.js
   ```
   Server runs on `http://localhost:3000`.

2. **Start the Frontend**
   Open a new terminal in the `frontend` folder:
   ```bash
   cd frontend
   npm install
   npm run dev
   ```
   App runs on `http://localhost:5173` (or similar).

## Usage
1. Open the Frontend URL.
2. Upload your Resume PDF.
3. Paste a Job Description Link.
4. Click **"Domain Expansion: Job Match"**.
5. Watch the "Infinite Void" animation while it analyzes.
6. See your Match Score, Missing Skills, and Improvements.

## Tech Stack
- Frontend: React (Vite), Anime.js, Lucide React
- Backend: Express, Multer, PDF-Parse, Cheerio
