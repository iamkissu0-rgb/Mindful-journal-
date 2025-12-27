
import { GoogleGenAI, Type } from "@google/genai";

export const geminiService = {
  analyzeEntry: async (content: string): Promise<{ mood: string; reflection: string }> => {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    
    try {
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `You are a mindful journaling assistant. Analyze the following entry for its emotional tone and provide a short, single-sentence empathetic reflection that encourages deeper thought.
        
        Entry: "${content}"`,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              mood: { 
                type: Type.STRING, 
                description: "A single word representing the primary emotion (e.g., Joyful, Melancholy, Determined, Calm)." 
              },
              reflection: { 
                type: Type.STRING, 
                description: "A short, empathetic reflection prompt (max 20 words)." 
              }
            },
            required: ["mood", "reflection"]
          }
        }
      });

      const jsonStr = response.text?.trim();
      if (!jsonStr) {
        throw new Error("Empty response from AI");
      }
      return JSON.parse(jsonStr);
    } catch (error) {
      console.error("AI analysis failed", error);
      return { 
        mood: "Thoughtful", 
        reflection: "Your words reflect a moment worth acknowledging. What did you learn about yourself today?" 
      };
    }
  }
};
