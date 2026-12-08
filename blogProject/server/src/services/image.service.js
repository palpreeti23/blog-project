import { cloudinaryConfigured, deleteImage, imageDeliveryUrl, uploadImageBuffer } from "../config/cloudinary.js";
import { Image } from "../models/Image.js";
import { HttpError, isObjectId } from "../utils/http.js";

function assertConfigured() {
  if (!cloudinaryConfigured) {
    throw new HttpError(503, "Image uploads are not configured on the server");
  }
}

export async function storeImage(file, ownerId) {
  assertConfigured();
  const result = await uploadImageBuffer(file.buffer);
  return Image.create({
    publicId: result.public_id,
    url: result.secure_url,
    ownerId,
    name: file.originalname,
    mimeType: file.mimetype,
    size: result.bytes ?? file.size,
    width: result.width,
    height: result.height,
  });
}

export async function findImage(id) {
  return isObjectId(id) ? Image.findById(id) : null;
}

export function imageUrl(image) {
  return cloudinaryConfigured ? imageDeliveryUrl(image.publicId) : image.url;
}

/** Delete from Cloudinary first, then the record, so a failure leaves nothing orphaned in the DB. */
export async function destroyImage(image) {
  assertConfigured();
  await deleteImage(image.publicId);
  await image.deleteOne();
}
