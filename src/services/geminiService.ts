import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export interface GeneratedMeal {
  name: string;
  type: string;
  protein: number;
  carbs: number;
  fats: number;
  cost: number;
  reason: string;
  isWorkoutFuel?: boolean;
}

export async function generateMealRecommendations(userData: any, language: string = 'id') {
  const prompt = `
    UserData: ${JSON.stringify(userData)}
    Target Language: ${language}
    Timestamp Context for Variety Seed: ${Math.random()}
    
    Generate 3 distinct meal recommendations (Breakfast, Lunch, Dinner).
    CRITICAL: AVOID REPETITION. Do NOT recommend standard meals (like Fried Rice/Nasi Goreng, plain Omelette, or generic Chicken) unless specifically asked. 
    BE CREATIVE and explore diverse local Indonesian healthy foods. 
    Examples to rotate: Sayur Asem, Gado-gado, Lodeh, Pepes Ikan, Tumis Kangkung, Tempe Bacem, Tahu Kuning, Soto Ayam (no skin), Bubur Manis (low sugar), etc.
    Vary the selections with every request.
    Each meal should fit within the user's daily budget of Rp${userData.budget}.
    Focus on protein and nutrient density.
    Respond in ${language === 'id' ? 'Indonesian' : 'English'}.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: { parts: [{ text: prompt }] },
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              name: { type: Type.STRING },
              type: { type: Type.STRING },
              protein: { type: Type.NUMBER },
              carbs: { type: Type.NUMBER },
              fats: { type: Type.NUMBER },
              cost: { type: Type.NUMBER },
              reason: { type: Type.STRING },
              isWorkoutFuel: { type: Type.BOOLEAN }
            },
            required: ['name', 'type', 'protein', 'cost', 'reason']
          }
        }
      }
    });

    return JSON.parse(response.text || '[]');
  } catch (error) {
    console.error("Gemini Error:", error);
    return [];
  }
}
