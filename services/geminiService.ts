
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateSalesInsights = async (salesData: any) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Analyze this AC service sales data and provide a brief executive summary for the owner. 
      Data: ${JSON.stringify(salesData)}`,
      config: {
        systemInstruction: "You are a business consultant for an AC service company called Sri Vel Enterprises. Provide insights on revenue trends and customer feedback.",
      }
    });
    return response.text;
  } catch (error) {
    console.error("Gemini Insight Error:", error);
    return "Unable to generate insights at this time.";
  }
};
