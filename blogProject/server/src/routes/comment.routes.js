import { Router } from "express";
import {
  createComment,
  deleteComment,
  listComments,
} from "../controllers/comment.controller.js";
import { requireAuth } from "../middleware/auth.js";

const router = Router();

router.get("/", listComments);
router.post("/", requireAuth, createComment);
router.delete("/:id", requireAuth, deleteComment);

export default router;
