import mongoose from 'mongoose';

const reportSchema = new mongoose.Schema(
  {
    content: {type: String, require: true},
    postId:{type: String, require: true},
    description: { type: String, required: true },
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "users" },
    images: [String],
    userReport: {type: mongoose.Schema.Types.ObjectId, ref: "users"},
    approve: {type:Boolean}
  },
  { timestamps: true }
);

export default mongoose.model('reports', reportSchema);
