import { GoogleGenerativeAI } from '@google/generative-ai';

// 1. Initialize Gemini
// Ensure GEMINI_API_KEY is set in Vercel Environment Variables
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || '');

export default async function handler(req, res) {
    // CORS Headers
    res.setHeader('Access-Control-Allow-Credentials', true);
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS,PATCH,DELETE,POST,PUT');
    res.setHeader('Access-Control-Allow-Headers', 'X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version');

    if (req.method === 'OPTIONS') {
        res.status(200).end();
        return;
    }

    if (req.method !== 'POST') {
        return res.status(405).json({ error: 'Method not allowed' });
    }

    try {
        const { prompt, modelType } = req.body;

        if (!prompt) {
            return res.status(400).json({ error: 'Prompt is required' });
        }

        // GEMINI 3 PROTOCOL SELECTION
        // Default to Flash for speed, allow Pro for complex reasoning
        const modelName = modelType === 'pro'
            ? 'gemini-3-pro-preview'
            : 'gemini-3-flash-preview';

        const model = genAI.getGenerativeModel({
            model: modelName,
            generationConfig: {
                temperature: 1.0, // Strict Gemini 3 Standard
            }
        });

        const result = await model.generateContent(prompt);
        const response = await result.response;
        const text = response.text();

        return res.status(200).json({ result: text });

    } catch (error) {
        console.error('Gemini Error:', error);
        return res.status(500).json({ error: 'AI Processing Failed', details: error.message });
    }
}
