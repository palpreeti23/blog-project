import { assertOwner } from "../middleware/auth.js";
import { destroyImage, findImage, imageUrl, storeImage } from "../services/image.service.js";
import { HttpError } from "../utils/http.js";

async function loadImage(id) {
  const image = await findImage(id);
  if (!image) throw new HttpError(404, "Image not found");
  return image;
}

// POST /api/files   (multipart/form-data, field "file")
export async function uploadFile(req, res) {
  if (!req.file) throw new HttpError(400, "No image was uploaded");
  const image = await storeImage(req.file, req.user._id);
  res.status(201).json({ ...image.toJSON(), url: imageUrl(image) });
}

// GET /api/files/:id/view   -> redirects to the image on Cloudinary's CDN
export async function viewFile(req, res) {
  const image = await loadImage(req.params.id);
  res.set("Cache-Control", "public, max-age=86400");
  res.redirect(302, imageUrl(image));
}

// DELETE /api/files/:id
export async function deleteFile(req, res) {
  const image = await loadImage(req.params.id);
  assertOwner(req, image.ownerId, "this image");
  await destroyImage(image);
  res.status(204).end();
}
