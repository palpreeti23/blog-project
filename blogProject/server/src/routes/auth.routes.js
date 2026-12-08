import { Router } from "express";
import { getCurrentUser, login, logout, signup } from "../controllers/auth.controller.js";
import { requireAuth } from "../middleware/auth.js";
import { authLimiter } from "../middleware/rateLimit.js";

const router = Router();

router.post("/signup", authLimiter, signup);
router.post("/login", authLimiter, login);
router.get("/me", requireAuth, getCurrentUser);
router.post("/logout", logout);

export default router;
