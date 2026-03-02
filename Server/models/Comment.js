import mongoose from 'mongoose';

const commentSchema = new mongoose.Schema(
  {
    content: { type: String, required: true },
    postId: { type: mongoose.Schema.Types.ObjectId, ref: "posts", required: true },
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "users", required: true },
    parentId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "comment", // Nếu là phản hồi -> lưu id bình luận cha
      default: null,
    },
    likes:
      {
        type: Number,
        default: 0, // Những user đã tym bình luận này
      },
  },
  { timestamps: true }
);

export default mongoose.model('comment', commentSchema);
