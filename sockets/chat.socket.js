import Message from "../models/Message.js";
import Conversation from "../models/Conversation.js";

export const chatSocket = (io) => {
  io.on("connection", (socket) => {

    // Join a specific conversation room
    socket.on("join_conversation", (conversationId) => {
      socket.join(conversationId);
      console.log(`User joined conversation: ${conversationId}`);
    });

    // Leave a conversation room
    socket.on("leave_conversation", (conversationId) => {
      socket.leave(conversationId);
      console.log(`User left conversation: ${conversationId}`);
    });

    // Handle sending messages
    socket.on("send_message", async (data) => {
      try {
        // Save message to database
        const message = await Message.create({
          conversationId: data.conversationId,
          senderId: data.senderId,
          text: data.text
        });

        // Update conversation's last message
        await Conversation.findByIdAndUpdate(data.conversationId, {
          lastMessage: data.text,
          lastMessageTime: new Date()
        });

        // Populate sender info
        const populatedMessage = await Message.findById(message._id)
          .populate('senderId', 'name avatar');

        // Emit to everyone in the conversation room
        io.to(data.conversationId).emit("receive_message", populatedMessage);
        
        // Notify participants about new message (for notifications)
        io.emit("new_message_notification", {
          conversationId: data.conversationId,
          message: data.text,
          senderId: data.senderId
        });

      } catch (error) {
        console.error("Error sending message:", error);
        socket.emit("message_error", { error: error.message });
      }
    });

    // Handle typing indicators
    socket.on("typing", (data) => {
      socket.to(data.conversationId).emit("user_typing", {
        userId: data.userId,
        conversationId: data.conversationId
      });
    });

    socket.on("stop_typing", (data) => {
      socket.to(data.conversationId).emit("user_stop_typing", {
        userId: data.userId,
        conversationId: data.conversationId
      });
    });

    // Handle disconnection
    socket.on("disconnect", () => {
      console.log("User disconnected:", socket.id);
    });

  });
};