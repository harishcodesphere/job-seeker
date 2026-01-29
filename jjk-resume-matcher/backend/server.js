const express = require('express');
const cors = require('cors');
const multer = require('multer');
const pdf = require('pdf-parse');
const axios = require('axios');
require('dotenv').config();

const app = express();
const port = process.env.PORT || 3000;
const OLLAMA_URL = 'http://127.0.0.1:11434/api/chat';

app.use(cors());
app.use(express.json());

const upload = multer({ storage: multer.memoryStorage() });

async function askAI(messages, jsonMode = true) {
    try {
        const response = await axios.post(OLLAMA_URL, {
            model: "mistral",
            messages: messages,
            format: jsonMode ? "json" : undefined,
            stream: false
        });
        return jsonMode ? JSON.parse(response.data.message.content) : response.data.message.content;
    } catch (e) {
        console.error("AI Error:", e.message);
        throw e;
    }
}

// 1. CHATBOT (Professional / Premium Theme)
app.post('/chat', async (req, res) => {
    try {
        const { message, context } = req.body;
        const systemPrompt = `
        You are 'NEXUS', an elite AI Career Strategist.
        You communicate with precision, confidence, and brevity.
        Your goal is to maximize the user's career potential.
        Context: ${JSON.stringify(context || {})}
        User query: "${message}"
        `;

        const reply = await askAI([{ role: "system", content: systemPrompt }, { role: "user", content: message }], false);
        res.json({ reply });
    } catch (e) { res.status(500).json({ error: e.message }); }
});

// 2. CORE ANALYSIS
app.post('/analyze-core', upload.single('resume'), async (req, res) => {
    try {
        if (!req.file) return res.status(400).json({ error: "No Resume" });
        const pdfData = await pdf(req.file.buffer);
        const text = pdfData.text.substring(0, 5000);

        const prompt = `
         Analyze this resume for a high-end job market. Location: "${req.body.location || 'Global'}".
         Resume: "${text}"
         
         Return JSON:
         {
             "profile": { "summary": "string", "level": "Senior/Executive", "score": 85 },
             "skills": { "top": ["A","B"], "missing": ["X","Y"] },
             "ats": { "score": 75 },
             "roles": [
                 { "title": "Role X", "location": "New York", "salary": "$150k+", "type": "Full-time", "tag": "High Match" }
             ]
         }
         `;
        const data = await askAI([{ role: "user", content: prompt }]);
        res.json({ ...data, rawText: text });
    } catch (e) { res.status(500).json({ error: e.message }); }
});

app.post('/gen-docs', async (req, res) => { res.json({ coverLetter: "Dear Hiring Manager..." }); });

app.listen(port, () => {
    console.log(`Server running on http://localhost:${port}`);
});
