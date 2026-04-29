import { Router } from "express";
import * as openAIController from "../controllers/openai.controller";

const router = Router();

// POST http://localhost:3000/api/openai/chat
router.post("/chat", openAIController.chat);

export default router;
