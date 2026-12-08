import { Category } from "../models/Category.js";
import { Post } from "../models/Post.js";
import { HttpError } from "../utils/http.js";

/** Number of published posts in each category, keyed by category name. */
async function publishedCounts() {
  const rows = await Post.aggregate([
    { $match: { status: "active" } },
    { $group: { _id: "$category", count: { $sum: 1 } } },
  ]);
  return new Map(rows.map((row) => [row._id, row.count]));
}

function withCount(category, counts) {
  return { ...category.toJSON(), postCount: counts.get(category.name) || 0 };
}

// GET /api/categories
export async function listCategories(_req, res) {
  const [categories, counts] = await Promise.all([
    Category.find().sort({ order: 1, name: 1 }),
    publishedCounts(),
  ]);
  const documents = categories.map((category) => withCount(category, counts));
  res.json({ total: documents.length, documents });
}

// GET /api/categories/:slug
export async function getCategory(req, res) {
  const category = await Category.findOne({ slug: String(req.params.slug).toLowerCase() });
  if (!category) throw new HttpError(404, "Category not found");
  res.json(withCount(category, await publishedCounts()));
}
