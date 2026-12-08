import mongoose from "mongoose";
import { clientShape } from "../utils/http.js";

// One document per image uploaded to Cloudinary. Posts store this document's
// id in featuredImage; the record lets the API check who owns an image.
const imageSchema = new mongoose.Schema(
  {
    publicId: { type: String, required: true, unique: true },
    url: { type: String, required: true },
    ownerId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
    name: { type: String, trim: true, maxlength: 255 },
    mimeType: { type: String },
    size: { type: Number },
    width: { type: Number },
    height: { type: Number },
  },
  { timestamps: true, toJSON: clientShape() },
);

export const Image = mongoose.model("Image", imageSchema);
