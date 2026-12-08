import mongoose from "mongoose";
import { clientShape } from "../utils/http.js";

const commentSchema = new mongoose.Schema(
  {
    postId: { type: mongoose.Schema.Types.ObjectId, ref: "Post", required: true },
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    userName: { type: String, required: true, trim: true, maxlength: 128 },
    content: { type: String, required: true, trim: true, maxlength: 2000 },
  },
  { timestamps: true, toJSON: clientShape() },
);

commentSchema.index({ postId: 1, createdAt: -1 });

export const Comment = mongoose.model("Comment", commentSchema);
