import { Like, REACTIONS } from "../models/Like.js";
import { Post } from "../models/Post.js";
import { HttpError, readString, toObjectId } from "../utils/http.js";

function readReaction(value) {
  const type = readString(value, "type");
  if (!REACTIONS.includes(type)) {
    throw new HttpError(400, `type must be one of: ${REACTIONS.join(", ")}`);
  }
  return type;
}

// POST /api/likes/toggle   { postId, type: "like" | "dislike" }
// Same reaction again removes it; the other reaction switches to it.
export async function toggleReaction(req, res) {
  const postId = toObjectId(readString(req.body?.postId, "postId"), "Post");
  const type = readReaction(req.body?.type);
  const userId = req.user._id;

  const existing = await Like.findOne({ postId, userId });
  if (existing?.type === type) {
    await existing.deleteOne();
    return res.json({ type: null });
  }
  if (existing) {
    existing.type = type;
    await existing.save();
    return res.json({ type });
  }

  if (!(await Post.exists({ _id: postId }))) throw new HttpError(404, "Post not found");
  await Like.create({ postId, userId, type });
  res.status(201).json({ type });
}

// GET /api/likes/count?postId=&type=
export async function countReactions(req, res) {
  const postId = toObjectId(readString(req.query.postId, "postId"), "Post");
  const type = readReaction(req.query.type);
  res.json({ total: await Like.countDocuments({ postId, type }) });
}

// GET /api/likes/me?postId=   -> { type: "like" | "dislike" | null }
export async function getMyReaction(req, res) {
  const postId = toObjectId(readString(req.query.postId, "postId"), "Post");
  const like = await Like.findOne({ postId, userId: req.user._id });
  res.json({ type: like?.type ?? null });
}
