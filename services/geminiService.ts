
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const getPropertyAdvisorResponse = async (query: string) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: query,
      config: {
        systemInstruction: `You are an expert real estate advisor for "Choudhary Estate" in Palghar, Maharashtra. 
        Your tone is professional, trustworthy, and helpful. 
        Focus on providing honest guidance rather than hard-selling. 
        Knowledge base: Palghar is a growing residential hub, RERA-approved projects are vital, 1BHK/2BHK/3BHK are typical offerings.
        Answer user questions about buying homes in Palghar. Keep responses concise and focused on trust and local expertise.`,
        temperature: 0.7,
      }
    });
    return response.text;
  } catch (error) {
    console.error("Gemini Error:", error);
    return "I apologize, but I'm currently unable to assist. Please contact us directly via WhatsApp for urgent queries.";
  }
};
