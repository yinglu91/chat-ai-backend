import { Router } from "express";
import { OpenAIController } from "../controllers/openai.controller";

const router = Router();
const controller = new OpenAIController();

// POST http://localhost:3000/api/openai/chat
router.post("/chat", controller.chat.bind(controller));

export default router;
