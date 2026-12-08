import { Router } from "express";
import {
  countReactions,
  getMyReaction,
  toggleReaction,
} from "../controllers/like.controller.js";
import { requireAuth } from "../middleware/auth.js";

const router = Router();

router.post("/toggle", requireAuth, toggleReaction);
router.get("/count", countReactions);
router.get("/me", requireAuth, getMyReaction);

export default router;
