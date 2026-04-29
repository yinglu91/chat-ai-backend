import { Request, Response } from "express";
import * as openAIService from "../services/openai.service";
import { ChatRequest } from "../types/openai.types";

export const chat = async (req: Request, res: Response) => {
  try {
    const { prompt } = req.body as ChatRequest;

    if (!prompt) {
      return res.status(400).json({ error: "Prompt is required" });
    }

    const reply = await openAIService.generateResponse(prompt);

    return res.json({ reply });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: "Internal Server Error" });
  }
};
