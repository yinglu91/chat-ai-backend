import express, { Request, Response } from "express";
import dotenv from "dotenv";
import OpenAI from "openai";

dotenv.config();

const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

app.post("/api/chat", async (req: Request, res: Response) => {
  try {
    const userQuestion = req.body.question;

    if (!userQuestion) {
      return res.status(400).send("Question is required");
    }

    const response = await client.chat.completions.create({
      model: "gpt-5-nano",
      messages: [
        {
          role: "system",
          content: "Answer in 20 words or fewer. Be concise and direct.",
        },
        {
          role: "user",
          content: userQuestion,
        },
      ],
    });

    const text = response.choices[0]?.message?.content?.trim() || "";
    res.type("text/plain").send(text);
  } catch (error) {
    console.error(error);
    res.status(500).send("Error generating response");
  }
});

app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});
