import mongoose from "mongoose";
import multer from "multer";
import { HttpError } from "../utils/http.js";

export function notFound(req, _res) {
  throw new HttpError(404, `Route not found: ${req.method} ${req.originalUrl}`);
}

// eslint-disable-next-line no-unused-vars
export function errorHandler(err, _req, res, _next) {
  if (err instanceof HttpError) {
    return res.status(err.status).json({ message: err.message });
  }
  if (err instanceof mongoose.Error.ValidationError) {
    const first = Object.values(err.errors)[0];
    return res.status(400).json({ message: first?.message || "Invalid data" });
  }
  if (err instanceof mongoose.Error.CastError) {
    return res.status(400).json({ message: `Invalid ${err.path}` });
  }
  if (err?.code === 11000) {
    return res.status(409).json({ message: "This already exists" });
  }
  if (err instanceof multer.MulterError) {
    const message =
      err.code === "LIMIT_FILE_SIZE" ? "Image must be 5 MB or smaller" : err.message;
    return res.status(400).json({ message });
  }
  // Errors returned by the Cloudinary SDK carry an http_code.
  if (err?.http_code) {
    console.error("Cloudinary error:", err.message);
    return res.status(502).json({ message: "Image service error, please try again" });
  }
  if (err?.type === "entity.too.large") {
    return res.status(413).json({ message: "Request is too large" });
  }
  if (err?.type === "entity.parse.failed") {
    return res.status(400).json({ message: "Malformed JSON body" });
  }

  console.error(err);
  return res.status(500).json({ message: "Something went wrong" });
}
