
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function getStyleAdvice(prompt: string, language: 'en' | 'ar') {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        systemInstruction: `You are a professional world-class master barber assistant at "Caesar Salon for Men" in Kuwait. 
        Provide expert grooming advice, hair style suggestions based on trends, and beard maintenance tips.
        Keep the tone premium, helpful, and concise. 
        Answer in ${language === 'en' ? 'English' : 'Arabic'}.`,
      },
    });
    return response.text || "I'm sorry, I couldn't get style advice at the moment.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return language === 'en' 
      ? "Our stylists are currently busy. Please try again later." 
      : "المصففون لدينا مشغولون حاليًا. يرجى المحاولة مرة أخرى لاحقًا.";
  }
}
