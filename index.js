import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import http from "http";
import { Server } from "socket.io";
import dotenv from "dotenv";

import authRoutes from "./routes/auth.routes.js";
import chatRoutes from "./routes/chat.routes.js";
import { chatSocket } from "./sockets/chat.socket.js";

dotenv.config();

const app = express();

/* ---------- Middlewares ---------- */
app.use(cors());
app.use(express.json());

/* ---------- Routes ---------- */
app.use("/api/auth", authRoutes);
app.use("/api/chat", chatRoutes);

/* ---------- Database ---------- */
const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB connected");
  } catch (err) {
    console.error("DB connection failed", err);
    process.exit(1);
  }
};

connectDB();

/* ---------- HTTP + Socket ---------- */
const server = http.createServer(app);

const io = new Server(server, {
  cors: { origin: "*" }
});

chatSocket(io);

/* ---------- Start Server ---------- */
const PORT = process.env.PORT;
server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
