
import { GoogleGenAI, Type } from "@google/genai";

// API Key provided by user
const API_KEY = 'AIzaSyApgCPOexzlTUioEhdZxnsvuUDBsh17NK8';

const ai = new GoogleGenAI({ apiKey: API_KEY });

export const getDiscoverTopics = async (): Promise<string[]> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: 'List 12 trending and popular video categories for a modern social video platform (e.g. Music, Tech, Gaming, Vlog, Comedy, etc). Return concise one or two word titles.',
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.ARRAY,
          items: { type: Type.STRING }
        }
      }
    });
    
    // safe parsing
    const text = response.text;
    if (!text) return [];
    return JSON.parse(text);
  } catch (error) {
    console.error("Failed to fetch AI topics:", error);
    return [];
  }
};

export const getVideoTopics = async (videoTitle: string): Promise<string[]> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Generate 8 short, engaging, and relevant tags or topic keywords for a video titled "${videoTitle}".`,
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.ARRAY,
          items: { type: Type.STRING }
        }
      }
    });
    
    const text = response.text;
    if (!text) return [];
    return JSON.parse(text);
  } catch (error) {
    console.error("Failed to fetch AI video topics:", error);
    return [];
  }
};
