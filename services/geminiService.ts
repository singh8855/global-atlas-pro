import { GoogleGenAI, Type, Schema } from "@google/genai";
import { CountryData } from '../types';

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

const countrySchema: Schema = {
  type: Type.OBJECT,
  properties: {
    name: { type: Type.STRING, description: "Official name of the country" },
    capital: { type: Type.STRING, description: "Capital city" },
    population: { type: Type.STRING, description: "Approximate population with units (e.g. 10.5 million)" },
    currency: { type: Type.STRING, description: "Name of the currency" },
    officialLanguage: { type: Type.STRING, description: "Primary official language" },
    region: { type: Type.STRING, description: "Continent or region" },
    description: { type: Type.STRING, description: "A brief 2-sentence summary of the country's history and culture" },
    funFacts: { 
      type: Type.ARRAY, 
      items: { type: Type.STRING },
      description: "3 interesting and unique facts about the country" 
    },
    majorExports: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: "Top 3 major export products"
    },
    gdp: { type: Type.STRING, description: "Approximate GDP in USD" },
    internetDomain: { type: Type.STRING, description: "Top-level domain (e.g. .us)" },
    callingCode: { type: Type.STRING, description: "International calling code (e.g. +1)" }
  },
  required: ["name", "capital", "population", "currency", "officialLanguage", "region", "description", "funFacts", "majorExports", "gdp"]
};

export const fetchCountryDetails = async (countryName: string): Promise<CountryData> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `Generate a detailed profile for the country: ${countryName}.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: countrySchema,
        systemInstruction: "You are a professional geographer. Provide accurate, up-to-date information.",
      },
    });

    const text = response.text;
    if (!text) throw new Error("No data returned");
    
    return JSON.parse(text) as CountryData;
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw error;
  }
};

export const suggestCountries = async (query: string): Promise<string[]> => {
    // A lighter weight call for suggestions
    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: `List 5 country names that match or are related to the search query: "${query}". Return only a JSON array of strings.`,
            config: {
                responseMimeType: "application/json",
                responseSchema: {
                    type: Type.ARRAY,
                    items: { type: Type.STRING }
                }
            }
        });
        return JSON.parse(response.text || "[]");
    } catch (e) {
        return [];
    }
}