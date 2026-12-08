import mongoose from "mongoose";
import { clientShape } from "../utils/http.js";

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 128 },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
      maxlength: 254,
    },
    passwordHash: { type: String, required: true },
  },
  { timestamps: true, toJSON: clientShape(["passwordHash"]) },
);

export const User = mongoose.model("User", userSchema);
