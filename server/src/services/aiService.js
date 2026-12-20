
import { GoogleGenAI } from "@google/genai";

export const generateBoardSummary = async (boardData) => {
  const apiKey = process.env.GEMINI_API_KEY;

  if (!apiKey) {
    throw new Error("GEMINI_API_KEY is missing from server/.env");
  }

  // Initialize Gemini only when the function is called
  const ai = new GoogleGenAI({ apiKey });

  const prompt = `
You are an AI project management assistant.

Analyze this project board:

${JSON.stringify(boardData, null, 2)}

Generate a summary with these sections:

1. Overall Progress
2. Task Analysis
3. Priority Insights
4. Potential Bottlenecks
5. Three Actionable Recommendations

Use simple, professional language.
Only use information present in the board data.
Do not invent task statuses or completion percentages.
`;

  const response = await ai.models.generateContent({
    model: "gemini-3.8-flash",
    contents: prompt,
    config: {
      temperature: 0.4,
    },
  });

  return response.text;
};
