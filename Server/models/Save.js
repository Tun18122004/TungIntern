import mongoose from 'mongoose';

const saveSchema = new mongoose.Schema(
  {
    postId:{type: String, require: true},
   description: { type: String, required: true },
   userId: { type: mongoose.Schema.Types.ObjectId, ref: "users" },
   images: [String],
   user: {type: String, required: true}
  },
  { timestamps: true }
);

export default mongoose.model('save_posts', saveSchema);
