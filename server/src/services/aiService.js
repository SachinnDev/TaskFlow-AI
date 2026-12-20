
import { GoogleGenAI } from "@google/genai";

const delay = (ms) =>
  new Promise((resolve) => setTimeout(resolve, ms));

export const generateBoardSummary = async (boardData) => {
  const apiKey = process.env.GEMINI_API_KEY;

  if (!apiKey) {
    throw new Error("GEMINI_API_KEY is missing from server/.env");
  }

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

  const maxRetries = 2;

  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    try {
      const response = await ai.models.generateContent({
        model: "gemini-3.8-flash",
        contents: prompt,
        config: {
          temperature: 0.4,
        },
      });

      if (!response.text) {
        throw new Error("Gemini returned an empty response.");
      }

      return response.text;

    } catch (error) {
      const status = error.status || error.code;

      const temporaryError = [429, 500, 502, 503, 504].includes(
        Number(status)
      );

      if (!temporaryError || attempt === maxRetries) {
        console.error("AI Summary Error:", error);
        throw error;
      }

      const waitTime = 2000 * (attempt + 1);

      console.log(
        `Gemini temporarily unavailable. Retrying in ${waitTime / 1000}s...`
      );

      await delay(waitTime);
    }
  }
};
