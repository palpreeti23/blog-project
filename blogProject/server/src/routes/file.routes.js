import { Router } from "express";
import { deleteFile, uploadFile, viewFile } from "../controllers/file.controller.js";
import { requireAuth } from "../middleware/auth.js";
import { uploadImage } from "../middleware/upload.js";

const router = Router();

router.post("/", requireAuth, uploadImage, uploadFile);
router.get("/:id/view", viewFile);
router.delete("/:id", requireAuth, deleteFile);

export default router;
