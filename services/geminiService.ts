import { GoogleGenAI } from "@google/genai";
import { Product } from "../types";

// Initialize Gemini
// Note: In a real production app, ensure strict backend proxying for keys.
// Here we assume the key is available via environment variable as per instructions.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const getStyleAdvice = async (
  query: string, 
  availableProducts: Product[]
): Promise<string> => {
  try {
    const productContext = availableProducts.map(p => 
      `- ${p.name} by ${p.brand} ($${p.price}, ${p.category}, ${p.region})`
    ).join('\n');

    const systemInstruction = `
      You are the "Expert Style Concierge" for SHOELIFESTYLE, a luxury footwear platform.
      Your tone is sophisticated, knowledgeable, and helpful (like a personal stylist at a high-end boutique).
      
      You have access to the following current inventory:
      ${productContext}

      When a user asks for advice:
      1. Analyze their request for occasion, style preference, or mood.
      2. Recommend specific products from the inventory above.
      3. Explain WHY it fits their need using fashion terminology.
      4. Keep responses concise (under 100 words) but elegant.
      
      If the user asks about something unrelated to fashion/shoes, politely steer them back to style.
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: query,
      config: {
        systemInstruction: systemInstruction,
      }
    });

    return response.text || "I apologize, I'm currently consulting with other stylists. Please try again in a moment.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Our style concierge is momentarily unavailable. Please browse our curated collections.";
  }
};