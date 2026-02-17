
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateGroupNames = async (count: number) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Generate ${count} creative, professional, and positive team names for a corporate event.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            names: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            }
          },
          required: ["names"]
        }
      }
    });

    const data = JSON.parse(response.text || '{"names": []}');
    return data.names as string[];
  } catch (error) {
    console.error("Gemini failed to generate names", error);
    return Array.from({ length: count }, (_, i) => `小組 ${i + 1}`);
  }
};
