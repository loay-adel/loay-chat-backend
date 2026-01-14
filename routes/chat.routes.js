import express from "express";
import { createConversation } from "../controllers/chat.controller.js";
import { authMiddleware } from "../middleware/auth.middleware.js";

const router = express.Router();

router.post("/conversation", authMiddleware, createConversation);

export default router;
