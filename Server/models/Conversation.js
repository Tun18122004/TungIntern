import mongoose from "mongoose";

const conversationSchema = new mongoose.Schema(
  {
    members: {
      type: [mongoose.Schema.Types.ObjectId],
      ref: "users",
      required: true,
    },
    lastMessage: {
      type: String,
      default: "",
    },
    lastSender: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "users",
      default: null,
    },
  },
  {
    timestamps: true, // tự động tạo createdAt và updatedAt
  }
);

export default mongoose.model("Conversation", conversationSchema);
