import mongoose from "mongoose";
import { clientShape } from "../utils/http.js";

const categorySchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 64, unique: true },
    slug: { type: String, required: true, trim: true, lowercase: true, maxlength: 64, unique: true },
    description: { type: String, trim: true, maxlength: 280, default: "" },
    // Key of the icon the client draws for this category, e.g. "laptop".
    icon: { type: String, trim: true, maxlength: 32, default: "tag" },
    // Accent colour as a hex string, e.g. "#2563eb".
    color: { type: String, trim: true, match: /^#[\da-f]{6}$/i, default: "#6a3fe3" },
    image: { type: String, trim: true, maxlength: 512, default: "" },
    order: { type: Number, default: 0 },
  },
  { timestamps: true, toJSON: clientShape() },
);

export const Category = mongoose.model("Category", categorySchema);
