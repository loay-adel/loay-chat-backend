import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  name: String,
  email: { type: String, unique: true },
  password: String,
  googleId: String,
  provider: {
    type: String,
    enum: ["local", "google"],
    default: "local"
  }
});

export default mongoose.model("User", userSchema);
