
import { GoogleGenAI, Type } from "@google/genai";
import { WeeklyMealPlan, User, DietType } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const analyzeFoodImage = async (base64Image: string) => {
  const model = 'gemini-3-flash-preview';
  
  const response = await ai.models.generateContent({
    model,
    contents: {
      parts: [
        { inlineData: { mimeType: 'image/jpeg', data: base64Image } },
        { text: "Identify this food and provide nutritional information in JSON format. Include foodName, calories, protein (g), carbs (g), fats (g), and confidence (0-1)." }
      ]
    },
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          foodName: { type: Type.STRING },
          calories: { type: Type.NUMBER },
          protein: { type: Type.NUMBER },
          carbs: { type: Type.NUMBER },
          fats: { type: Type.NUMBER },
          confidence: { type: Type.NUMBER }
        },
        required: ["foodName", "calories", "protein", "carbs", "fats", "confidence"]
      }
    }
  });

  return JSON.parse(response.text || '{}');
};

export const getWeeklyDietPlan = async (user: User, dietType: DietType): Promise<WeeklyMealPlan> => {
  const model = 'gemini-3-flash-preview';
  
  const prompt = `Act as a clinical nutritionist. Create a full 7-day (Monday to Sunday) weekly meal plan.
    User Profile: ${user.age}yo ${user.gender}, ${user.weight}kg, ${user.height}cm. 
    Activity: ${user.activityLevel}. Goal: ${user.goal}.
    Dietary Preference: ${dietType}.
    Ensure daily variety. Provide the plan in a strict JSON format.`;

  const response = await ai.models.generateContent({
    model,
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          dietType: { type: Type.STRING },
          macroDistribution: {
            type: Type.OBJECT,
            properties: {
              protein: { type: Type.STRING },
              carbs: { type: Type.STRING },
              fats: { type: Type.STRING }
            }
          },
          days: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                day: { type: Type.STRING },
                breakfast: { type: Type.STRING },
                lunch: { type: Type.STRING },
                dinner: { type: Type.STRING },
                snacks: { type: Type.ARRAY, items: { type: Type.STRING } },
                totalCalories: { type: Type.NUMBER }
              },
              required: ["day", "breakfast", "lunch", "dinner", "snacks", "totalCalories"]
            }
          }
        },
        required: ["dietType", "days", "macroDistribution"]
      }
    }
  });

  return JSON.parse(response.text || '{}');
};

export const startChat = (systemInstruction: string) => {
  return ai.chats.create({
    model: 'gemini-3-flash-preview',
    config: { systemInstruction }
  });
};
