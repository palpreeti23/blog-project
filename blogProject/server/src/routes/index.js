import { Router } from "express";
import { notFound } from "../middleware/errors.js";
import authRoutes from "./auth.routes.js";
import categoryRoutes from "./category.routes.js";
import commentRoutes from "./comment.routes.js";
import fileRoutes from "./file.routes.js";
import likeRoutes from "./like.routes.js";
import postRoutes from "./post.routes.js";

const router = Router();

router.get("/health", (_req, res) => res.json({ status: "ok" }));
router.use("/auth", authRoutes);
router.use("/categories", categoryRoutes);
router.use("/posts", postRoutes);
router.use("/comments", commentRoutes);
router.use("/likes", likeRoutes);
router.use("/files", fileRoutes);
router.use(notFound);

export default router;
