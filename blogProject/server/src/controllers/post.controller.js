import { assertOwner } from "../middleware/auth.js";
import { Comment } from "../models/Comment.js";
import { Like } from "../models/Like.js";
import { POST_STATUSES, Post } from "../models/Post.js";
import { categoryExists } from "../services/category.service.js";
import { destroyImage, findImage } from "../services/image.service.js";
import { HttpError, isObjectId, readString } from "../utils/http.js";

/** Validate the editable fields of a post. With partial, missing fields are left out. */
function readPost(body = {}, { partial = false } = {}) {
  const required = !partial;
  const data = {
    title: readString(body.title, "Title", { required, max: 255 }),
    slug: readString(body.slug, "Slug", { required, max: 255 }),
    content: readString(body.content, "Content", { required, max: 500_000, trim: false }),
    featuredImage: readString(body.featuredImage, "Featured image", { required }),
    category: readString(body.category, "Category", { required, max: 64 }),
    status: readString(body.status, "Status", { required: false }),
  };
  if (data.status !== undefined && !POST_STATUSES.includes(data.status)) {
    throw new HttpError(400, `Status must be one of: ${POST_STATUSES.join(", ")}`);
  }
  for (const key of Object.keys(data)) if (data[key] === undefined) delete data[key];
  return data;
}

async function assertCategoryExists(name) {
  if (name !== undefined && !(await categoryExists(name))) {
    throw new HttpError(400, `Unknown category "${name}"`);
  }
}

async function assertImageExists(imageId) {
  if (!(await findImage(imageId))) {
    throw new HttpError(400, "Featured image not found, please upload it again");
  }
}

/** Posts are addressed by id; a slug works too. */
async function loadPost(idOrSlug) {
  const post = isObjectId(idOrSlug)
    ? await Post.findById(idOrSlug)
    : await Post.findOne({ slug: String(idOrSlug) });
  if (!post) throw new HttpError(404, "Post not found");
  return post;
}

// GET /api/posts?status=&category=&userId=   (newest first)
export async function listPosts(req, res) {
  const filter = {};
  for (const key of ["status", "category", "userId"]) {
    if (typeof req.query[key] === "string" && req.query[key]) filter[key] = req.query[key];
  }
  const documents = await Post.find(filter).sort({ createdAt: -1 });
  res.json({ total: documents.length, documents });
}

// GET /api/posts/:id
export async function getPost(req, res) {
  res.json(await loadPost(req.params.id));
}

// POST /api/posts
export async function createPost(req, res) {
  const data = readPost(req.body);
  await assertCategoryExists(data.category);
  await assertImageExists(data.featuredImage);

  const post = await Post.create({
    ...data,
    userId: req.user._id,
    authorName: req.user.name,
  });
  res.status(201).json(post);
}

// PATCH /api/posts/:id
export async function updatePost(req, res) {
  const post = await loadPost(req.params.id);
  assertOwner(req, post.userId, "this post");

  const data = readPost(req.body, { partial: true });
  await assertCategoryExists(data.category);
  if (data.featuredImage && data.featuredImage !== post.featuredImage) {
    await assertImageExists(data.featuredImage);
  }

  Object.assign(post, data, { authorName: req.user.name });
  await post.save();
  res.json(post);
}

// DELETE /api/posts/:id   (also removes its comments, reactions and cover image)
export async function deletePost(req, res) {
  const post = await loadPost(req.params.id);
  assertOwner(req, post.userId, "this post");

  await Promise.all([
    Comment.deleteMany({ postId: post._id }),
    Like.deleteMany({ postId: post._id }),
  ]);
  await post.deleteOne();

  const image = await findImage(post.featuredImage);
  if (image && String(image.ownerId) === String(req.user._id)) {
    await destroyImage(image).catch((error) =>
      console.error(`Could not delete image ${image.publicId}:`, error.message),
    );
  }

  res.json({ $id: String(post._id) });
}
