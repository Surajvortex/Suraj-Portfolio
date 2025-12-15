import { GoogleGenAI, GenerateContentResponse } from "@google/genai";
import { RESUME_CONTEXT } from "../constants";

// Initialize Gemini Client
// CRITICAL: Ensure VITE_GEMINI_API_KEY is available in the environment.
const apiKey = import.meta.env.VITE_GEMINI_API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

export const chatWithResume = async (userMessage: string): Promise<string> => {
  if (!apiKey) {
    console.warn("Gemini API Key is missing. Check .env.local for VITE_GEMINI_API_KEY");
    return "Demo mode: API Key not configured. (Please set VITE_GEMINI_API_KEY in .env.local)";
  }

  try {
    const model = 'gemini-2.5-flash';

    // We use a simple generateContent call with system instructions embedded in the prompt context 
    // or via the config if using a model that supports systemInstruction properly in this SDK version.
    // For 2.5-flash, we can pass systemInstruction in the config.

    const response: GenerateContentResponse = await ai.models.generateContent({
      model: model,
      contents: userMessage,
      config: {
        systemInstruction: RESUME_CONTEXT,
        maxOutputTokens: 300, // Keep answers concise for chat
        temperature: 0.7,
      },
    });

    // Extract text directly
    const text = response.text;
    return text || "I couldn't generate a response at the moment.";

  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Sorry, I'm having trouble connecting to my brain right now. Please try again later.";
  }
};