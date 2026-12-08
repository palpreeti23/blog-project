import mongoose from "mongoose";
import { clientShape } from "../utils/http.js";

export const POST_STATUSES = ["active", "inactive"];

const postSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true, maxlength: 255 },
    slug: { type: String, required: true, trim: true, maxlength: 255, index: true },
    content: { type: String, required: true },
    featuredImage: { type: String, required: true },
    category: { type: String, required: true, trim: true, maxlength: 64, index: true },
    status: { type: String, enum: POST_STATUSES, default: "active", index: true },
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
    authorName: { type: String, required: true, trim: true, maxlength: 128 },
  },
  { timestamps: true, toJSON: clientShape() },
);

postSchema.index({ createdAt: -1 });

export const Post = mongoose.model("Post", postSchema);
