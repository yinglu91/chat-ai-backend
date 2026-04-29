import OpenAI from "openai";
import { env } from "../config/env";

const client = new OpenAI({
  apiKey: env.OPENAI_API_KEY,
});

export const generateResponse = async (prompt: string): Promise<string> => {
  const response = await client.chat.completions.create({
    model: "gpt-5-nano",
    messages: [
      {
        role: "system",
        content: "Answer in 20 words or fewer. Be concise and direct.",
      },
      {
        role: "user",
        content: prompt,
      },
    ],
  });

//   console.log("open ai response: ", JSON.stringify(response));

  const text = response.choices[0]?.message?.content?.trim();

  return text || "No response generated";
};
