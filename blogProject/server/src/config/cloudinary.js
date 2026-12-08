import { v2 as cloudinary } from "cloudinary";
import { env } from "./env.js";

export const cloudinaryConfigured = Boolean(
  env.cloudinary.cloudName && env.cloudinary.apiKey && env.cloudinary.apiSecret,
);

if (cloudinaryConfigured) {
  cloudinary.config({
    cloud_name: env.cloudinary.cloudName,
    api_key: env.cloudinary.apiKey,
    api_secret: env.cloudinary.apiSecret,
    secure: true,
  });
} else if (!env.isTest) {
  console.warn(
    "Cloudinary is not configured (CLOUDINARY_CLOUD_NAME / CLOUDINARY_API_KEY / CLOUDINARY_API_SECRET). Image uploads will fail until it is.",
  );
}

/** Upload an in-memory file buffer to Cloudinary. Resolves with Cloudinary's upload result. */
export function uploadImageBuffer(buffer) {
  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      { folder: env.cloudinary.folder, resource_type: "image" },
      (error, result) => (error ? reject(error) : resolve(result)),
    );
    stream.end(buffer);
  });
}

export function deleteImage(publicId) {
  return cloudinary.uploader.destroy(publicId, { resource_type: "image", invalidate: true });
}

/** Delivery URL with automatic format (WebP/AVIF) and quality. */
export function imageDeliveryUrl(publicId) {
  return cloudinary.url(publicId, {
    secure: true,
    transformation: [{ fetch_format: "auto", quality: "auto" }],
  });
}

export { cloudinary };
