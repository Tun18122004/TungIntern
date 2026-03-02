import mongoose from 'mongoose';

const postSchema = new mongoose.Schema(
  {
   description: { type: String, required: true },
   price: { type: Number, required: true },
   nameProduct: {type: String },
   location: {type: String },
   categoryId: { type: String, required: true },
   userId: { type: mongoose.Schema.Types.ObjectId, ref: "users" },
   userParentId: { type: mongoose.Schema.Types.ObjectId, ref: "users" },
   postParentId: { type: String },
   descriptionChild: { type: String },
   images: [String],
   video: { type: String },
   report: {type: Boolean},
   approve: {type: Boolean},
  },
  { timestamps: true }
);

export default mongoose.model('posts', postSchema);
