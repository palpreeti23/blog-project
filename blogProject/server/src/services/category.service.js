import { Category } from "../models/Category.js";
import { defaultCategories } from "../seed/categories.js";

export function slugifyCategory(name) {
  return name.trim().toLowerCase().replace(/[^a-z\d]+/g, "-").replace(/^-|-$/g, "");
}

/** Add any default category that is missing. Existing ones are left untouched. */
export async function ensureDefaultCategories() {
  let added = 0;
  for (const [order, item] of defaultCategories.entries()) {
    const result = await Category.updateOne(
      { name: item.name },
      { $setOnInsert: { ...item, slug: slugifyCategory(item.name), order } },
      { upsert: true },
    );
    added += result.upsertedCount;
  }
  return added;
}

export async function categoryExists(name) {
  return Boolean(await Category.exists({ name }));
}
