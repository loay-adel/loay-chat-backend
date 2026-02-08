import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    username: {
      type: String,
      required: true,
      trim: true,
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
      index: true,
    },

    password: {
      type: String,
      // مطلوب فقط لو التسجيل local
      required: function () {
        return this.provider === "local";
      },
      minlength: 6,
    },

    googleId: {
      type: String,
      // موجود فقط لو Google
      required: function () {
        return this.provider === "google";
      },
    },

    provider: {
      type: String,
      enum: ["local", "google"],
      default: "local",
      required: true,
    },

    avatar: {
      type: String, // صورة البروفايل من جوجل أو غيره
    },

    emailVerified: {
      type: Boolean,
      default: false, // true مباشرة مع Google
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model("User", userSchema);
