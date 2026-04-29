import { Request, Response } from "express";
import { OpenAIService } from "../services/openai.service";
import { ChatRequest } from "../types/openai.types";

const service = new OpenAIService();

export class OpenAIController {
  async chat(req: Request, res: Response) {
    try {
      const { prompt } = req.body as ChatRequest;

      if (!prompt) {
        return res.status(400).json({ error: "Prompt is required" });
      }

      const reply = await service.generateResponse(prompt);

      return res.json({ reply });
    } catch (error) {
      console.error(error);
      return res.status(500).json({ error: "Internal Server Error" });
    }
  }
}
