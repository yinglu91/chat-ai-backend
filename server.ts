import express, { Request, Response } from "express";
import dotenv from "dotenv";
import OpenAI from "openai";

dotenv.config();

const app = express();
const port = process.env.PORT || 3000;

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

app.get("/api", async (req: Request, res: Response) => {
  try {
    const response = await client.chat.completions.create({
      model: "gpt-5-nano",
      messages: [
        {
          role: "user",
          content: "Come up with a new business idea for AI Agents",
        },
      ],
    });

    const text = response.choices[0]?.message?.content || "";
    res.type("text/plain").send(text);
  } catch (error) {
    console.error(error);
    res.status(500).send("Error generating idea");
  }
});

app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});