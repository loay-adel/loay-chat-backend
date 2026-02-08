import express from "express";
import { 
  createConversation,
  getUserConversations,
  getConversationMessages,
  sendMessage
} from "../controllers/chat.controller.js";
import { authMiddleware } from "../middleware/auth.middleware.js";

const router = express.Router();

router.post("/conversation", authMiddleware, createConversation);
router.get("/conversations", authMiddleware, getUserConversations);
router.get("/conversation/:id/messages", authMiddleware, getConversationMessages);
router.post("/message", authMiddleware, sendMessage);

export default router;