import Conversation from "../models/Conversation.js";

export const createConversation = async (req, res) => {
  const { userId } = req.body;

  const conversation = await Conversation.create({
    participants: [req.user.id, userId]
  });

  res.json(conversation);
};
