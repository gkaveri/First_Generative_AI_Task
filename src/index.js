
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();

const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY,
    apiVersion: "v1beta"
});

async function generateResponse() {
    try {
        const prompt = "Example RAG with Pratical Example";

        const response = await ai.models.generateContent({
            model: 'gemini-3-flash-preview',
            contents: prompt
        });

        console.log(response.text);

    } catch (error) {
        console.error("Gemini API Error:", error.message);
    }
}

generateResponse();
