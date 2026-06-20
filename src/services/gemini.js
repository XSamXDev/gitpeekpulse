import { GoogleGenAI } from "@google/genai";

const client = new GoogleGenAI({ apiKey: import.meta.env.VITE_GEMINI_API_KEY });





async function geminiCall(data) {
    try {
        const response = await client.models.generateContent({
            model: "gemini-3.5-flash",
            contents: `Generate a concise summary of this GitHub user profile: ${JSON.stringify(data, null, 2)}`,
            config: {
                systemInstruction: `You are a GitHub profile analyzer. Generate a professional summary of the user. Your output must be in plain string only no and bold or italic. Response must in 25 words. First add "About:" then write your response `,


            }
        });
        return response.text;
    } catch (err) {
        return `GitHub user profile card featuring followers, and following statistics. Includes account information, profile details, location, and overall GitHub presence. `
    }


}

export default geminiCall