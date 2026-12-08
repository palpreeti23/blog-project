import rateLimit from "express-rate-limit";
import { env } from "../config/env.js";

// Slow down password guessing: 20 attempts per 15 minutes per IP.
export const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 20,
  standardHeaders: "draft-7",
  legacyHeaders: false,
  skip: () => env.isTest,
  message: { message: "Too many attempts, please try again in a few minutes" },
});
