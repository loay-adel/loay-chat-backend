import Message from "../models/Message.js";

export const chatSocket = (io) => {
  io.on("connection", (socket) => {

    socket.on("join_conversation", (conversationId) => {
      socket.join(conversationId);
    });

    socket.on("send_message", async (data) => {
      const message = await Message.create(data);
      io.to(data.conversationId).emit("receive_message", message);
    });

  });
};
