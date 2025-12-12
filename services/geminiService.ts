import { GoogleGenAI, Type, Schema } from "@google/genai";
import { Character } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const characterSchema: Schema = {
  type: Type.OBJECT,
  properties: {
    name: { type: Type.STRING, description: "A unique fantasy name" },
    title: { type: Type.STRING, description: "An epithet or title, e.g., 'The Unbroken'" },
    characterClass: { type: Type.STRING, description: "Class like Warrior, Mage, Rogue, Druid, etc." },
    race: { type: Type.STRING, description: "Fantasy race like Human, Elf, Dwarf, Orc, Tiefling" },
    description: { type: Type.STRING, description: "A short, evocative physical description and personality trait (max 2 sentences)" },
    weapon: { type: Type.STRING, description: "Signature weapon or magical implement" },
    stats: {
      type: Type.OBJECT,
      properties: {
        strength: { type: Type.INTEGER, description: "Value between 1-10 (Strength stat)" },
        agility: { type: Type.INTEGER, description: "Value between 1-20" },
        intelligence: { type: Type.INTEGER, description: "Value between 1-20" },
        charisma: { type: Type.INTEGER, description: "Value between 1-20" },
        health: { type: Type.INTEGER, description: "Health Points (HP), typically between 10-30" },
        mana: { type: Type.INTEGER, description: "Mana Cost/Points (MP), typically between 1-10" },
      },
      required: ["strength", "agility", "intelligence", "charisma", "health", "mana"]
    }
  },
  required: ["name", "characterClass", "race", "description", "stats", "title", "weapon"]
};

export const generateCharacter = async (): Promise<Character> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: "Generate a creative, random fantasy RPG character card data. Include Stats for a Trading Card Game (Health, Mana, Strength).",
      config: {
        responseMimeType: "application/json",
        responseSchema: characterSchema,
        temperature: 1.0, 
      },
    });

    const text = response.text;
    if (!text) {
      throw new Error("No response text received from Gemini.");
    }

    const char = JSON.parse(text) as Character;
    // Add a temporary ID for React keys if not present
    char.id = crypto.randomUUID();
    return char;
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw error;
  }
};

export const generateCharacterPortrait = async (character: Character): Promise<string> => {
  try {
    const prompt = `A stylized, high-quality trading card art portrait of ${character.name}, a ${character.race} ${character.characterClass}. ${character.description}. Action pose, wielding ${character.weapon}. Art style: Fantasy TCG, digital painting, vibrant, highly detailed.`;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [{ text: prompt }],
      },
    });

    for (const part of response.candidates?.[0]?.content?.parts || []) {
      if (part.inlineData) {
        return `data:image/png;base64,${part.inlineData.data}`;
      }
    }
    throw new Error("No image data found in response");
  } catch (error) {
    console.error("Portrait Generation Error:", error);
    throw error;
  }
};

export const generateCharacterBackstory = async (character: Character): Promise<string> => {
  try {
    const prompt = `Write a 2 sentence flavor text for a trading card for ${character.name}, a ${character.race} ${character.characterClass}. Keep it lore-heavy and dramatic.`;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });

    const text = response.text;
    if (!text) {
      throw new Error("No backstory generated.");
    }
    return text.trim();
  } catch (error) {
    console.error("Backstory Generation Error:", error);
    throw error;
  }
};