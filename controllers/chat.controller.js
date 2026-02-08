import Conversation from "../models/Conversation.js";
import Message from "../models/Message.js";
import User from "../models/User.js";

// Get all conversations for current user
export const getUserConversations = async (req, res) => {
  try {
    const conversations = await Conversation.find({
      participants: req.user.id
    })
    .populate('participants', 'name email avatar')
    .sort({ updatedAt: -1 });

    res.json(conversations);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get messages for a specific conversation
export const getConversationMessages = async (req, res) => {
  try {
    const { id } = req.params;
    const messages = await Message.find({ conversationId: id })
      .populate('senderId', 'name avatar')
      .sort({ createdAt: 1 });

    res.json(messages);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Send a message (for REST API, Socket.io handles real-time)
export const sendMessage = async (req, res) => {
  try {
    const { conversationId, text } = req.body;
    
    const message = await Message.create({
      conversationId,
      senderId: req.user.id,
      text
    });

    // Update conversation's last message
    await Conversation.findByIdAndUpdate(conversationId, {
      lastMessage: text,
      updatedAt: new Date()
    });

    const populatedMessage = await Message.findById(message._id)
      .populate('senderId', 'name avatar');

    res.json(populatedMessage);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Check if conversation exists or create new
export const createConversation = async (req, res) => {
  try {
    const { userId } = req.body;

    // Check if conversation already exists
    let conversation = await Conversation.findOne({
      participants: { $all: [req.user.id, userId] }
    }).populate('participants', 'name email avatar');

    if (!conversation) {
      conversation = await Conversation.create({
        participants: [req.user.id, userId]
      });
      
      conversation = await Conversation.findById(conversation._id)
        .populate('participants', 'name email avatar');
    }

    res.json(conversation);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};