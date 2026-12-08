import mongoose from "mongoose";
import { clientShape } from "../utils/http.js";

export const REACTIONS = ["like", "dislike"];

const likeSchema = new mongoose.Schema(
  {
    postId: { type: mongoose.Schema.Types.ObjectId, ref: "Post", required: true },
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    type: { type: String, enum: REACTIONS, required: true },
  },
  { timestamps: true, toJSON: clientShape() },
);

// One reaction per user per post.
likeSchema.index({ postId: 1, userId: 1 }, { unique: true });
likeSchema.index({ postId: 1, type: 1 });

export const Like = mongoose.model("Like", likeSchema);
