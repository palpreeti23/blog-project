import { assertOwner } from "../middleware/auth.js";
import { Comment } from "../models/Comment.js";
import { Post } from "../models/Post.js";
import { HttpError, readString, toObjectId } from "../utils/http.js";

// GET /api/comments?postId=   (newest first)
export async function listComments(req, res) {
  const postId = toObjectId(readString(req.query.postId, "postId"), "Post");
  const documents = await Comment.find({ postId }).sort({ createdAt: -1 });
  res.json({ total: documents.length, documents });
}

// POST /api/comments   { postId, content }
export async function createComment(req, res) {
  const postId = toObjectId(readString(req.body?.postId, "postId"), "Post");
  const content = readString(req.body?.content, "Comment", { max: 2000 });
  if (!(await Post.exists({ _id: postId }))) throw new HttpError(404, "Post not found");

  const comment = await Comment.create({
    postId,
    content,
    userId: req.user._id,
    userName: req.user.name,
  });
  res.status(201).json(comment);
}

// DELETE /api/comments/:id   (author only)
export async function deleteComment(req, res) {
  const comment = await Comment.findById(toObjectId(req.params.id, "Comment"));
  if (!comment) throw new HttpError(404, "Comment not found");
  assertOwner(req, comment.userId, "this comment");

  await comment.deleteOne();
  res.json({ $id: String(comment._id) });
}
