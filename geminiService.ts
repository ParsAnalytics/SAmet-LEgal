import { GoogleGenAI, Type } from "@google/genai";
import { SYSTEM_PROMPT } from "../constants";
import { TriageResult, RiskLevel, Language } from "../types";

export const sendMessageToGemini = async (userMessage: string, language: Language): Promise<TriageResult> => {
  try {
    const apiKey = process.env.API_KEY;
    
    // Safety check to prevent crash if key is missing
    if (!apiKey) {
      console.warn("API Key is not set in process.env.API_KEY");
      throw new Error("API Key is missing");
    }

    // Initialize the AI client lazily to avoid startup crashes
    const ai = new GoogleGenAI({ apiKey });

    // Append language instruction to the user's message
    const languageInstruction = `[IMPORTANT: Respond in this language: ${language}]`;
    const finalMessage = `${languageInstruction} ${userMessage}`;

    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: finalMessage,
      config: {
        systemInstruction: SYSTEM_PROMPT,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            riskLevel: { type: Type.STRING, enum: [RiskLevel.HIGH, RiskLevel.MEDIUM, RiskLevel.LOW] },
            category: { type: Type.STRING },
            reply: { type: Type.STRING },
            requiresHuman: { type: Type.BOOLEAN },
          },
          required: ["riskLevel", "category", "reply", "requiresHuman"],
        },
      },
    });

    const text = response.text;
    if (!text) throw new Error("No response from AI");

    const result = JSON.parse(text) as TriageResult;
    return result;

  } catch (error) {
    console.error("Gemini Error:", error);
    // Fallback for error state
    return {
      riskLevel: RiskLevel.LOW,
      category: "Uncertain",
      reply: language === 'TR' 
        ? "Şu anda bu isteği analiz etmekte sorun yaşıyorum. Lütfen iletişim formunu kullanın."
        : language === 'RU'
          ? "В данный момент я не могу проанализировать этот запрос. Пожалуйста, используйте контактную форму."
          : "I'm having trouble analyzing that specific request right now. Please use the contact form below.",
      requiresHuman: true
    };
  }
};