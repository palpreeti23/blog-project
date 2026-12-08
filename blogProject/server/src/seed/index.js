// Fill the database with demo posts so the site looks alive.
//
//   npm run seed          add demo content (skips if it is already there)
//   npm run seed:reset    remove the demo content and add it again
//
// Requires MONGODB_URI and Cloudinary credentials in server/.env.
// The demo accounts' password is SEED_PASSWORD, or "demo-password" if unset.

import { fileURLToPath } from "node:url";
import bcrypt from "bcryptjs";
import mongoose from "mongoose";
import { cloudinaryConfigured } from "../config/cloudinary.js";
import { connectDB } from "../config/db.js";
import { Comment } from "../models/Comment.js";
import { Image } from "../models/Image.js";
import { Like } from "../models/Like.js";
import { Post } from "../models/Post.js";
import { User } from "../models/User.js";
import { ensureDefaultCategories } from "../services/category.service.js";
import { destroyImage, storeImage } from "../services/image.service.js";
import { demoAuthor, demoComments, demoPosts, demoReader } from "./data.js";

const DAY = 24 * 60 * 60 * 1000;

// Same slug rules as the post editor in the client.
function slugify(title) {
  return title
    .trim()
    .toLowerCase()
    .replace(/[^a-zA-Z\d\s]+/g, "-")
    .replace(/\s/g, "-");
}

async function downloadPhoto(photoId) {
  const url = `https://picsum.photos/id/${photoId}/1600/1000`;
  const response = await fetch(url);
  if (!response.ok) throw new Error(`Could not download ${url} (${response.status})`);
  const buffer = Buffer.from(await response.arrayBuffer());
  return {
    buffer,
    originalname: `cover-${photoId}.jpg`,
    mimetype: response.headers.get("content-type") || "image/jpeg",
    size: buffer.length,
  };
}

// The app strips query operators from filters (sanitizeFilter); these filters
// are built here, not from user input, so mark them as trusted.
const anyOf = (values) => mongoose.trusted({ $in: values });

async function removeDemoContent() {
  const users = await User.find({ email: anyOf([demoAuthor.email, demoReader.email]) });
  const userIds = users.map((user) => user._id);
  if (!userIds.length) return 0;

  const posts = await Post.find({ userId: anyOf(userIds) });
  const postIds = posts.map((post) => post._id);

  for (const Model of [Comment, Like]) {
    await Model.deleteMany({ postId: anyOf(postIds) });
    await Model.deleteMany({ userId: anyOf(userIds) });
  }
  await Post.deleteMany({ _id: anyOf(postIds) });
  for (const image of await Image.find({ ownerId: anyOf(userIds) })) {
    await destroyImage(image).catch((error) =>
      console.warn(`  could not delete image ${image.publicId}: ${error.message}`),
    );
  }
  await User.deleteMany({ _id: anyOf(userIds) });
  return posts.length;
}

export async function seed({ reset = false, password = process.env.SEED_PASSWORD || "demo-password", log = console.log } = {}) {
  if (!cloudinaryConfigured) {
    throw new Error("Cloudinary is not configured. Fill in the CLOUDINARY_* values in server/.env first.");
  }

  const addedCategories = await ensureDefaultCategories();
  if (addedCategories) log(`Added ${addedCategories} default categories.`);

  if (reset) {
    const removed = await removeDemoContent();
    log(`Removed previous demo content (${removed} posts).`);
  } else if (await User.exists({ email: demoAuthor.email })) {
    log("Demo content already exists. Run `npm run seed:reset` to recreate it.");
    return { created: 0 };
  }

  const passwordHash = await bcrypt.hash(password, 12);
  const [author, reader] = await User.create([
    { ...demoAuthor, passwordHash },
    { ...demoReader, passwordHash },
  ]);

  const now = Date.now();
  const posts = [];
  for (const [index, item] of demoPosts.entries()) {
    log(`  [${index + 1}/${demoPosts.length}] ${item.title}`);
    const image = await storeImage(await downloadPhoto(item.photoId), author._id);
    // Spread posts over the past weeks, newest first.
    const createdAt = new Date(now - index * 2.5 * DAY - 3 * 60 * 60 * 1000);
    posts.push(
      await Post.create({
        title: item.title,
        slug: slugify(item.title),
        content: item.content.trim(),
        category: item.category,
        status: "active",
        featuredImage: String(image._id),
        userId: author._id,
        authorName: author.name,
        createdAt,
        updatedAt: createdAt,
      }),
    );
  }

  // A little engagement so the counters are not all zero.
  for (const [i, post] of posts.entries()) {
    const text = demoComments[post.title];
    if (text) {
      await Comment.create({ postId: post._id, userId: reader._id, userName: reader.name, content: text });
    }
    if (i % 3 !== 2) await Like.create({ postId: post._id, userId: reader._id, type: "like" });
  }

  log(`\nCreated ${posts.length} demo posts.`);
  log(`Log in as the demo author to edit them:  ${demoAuthor.email}  /  ${password}`);
  return { created: posts.length };
}

// Run directly: node src/seed/index.js [--reset]
if (process.argv[1] === fileURLToPath(import.meta.url)) {
  try {
    await connectDB();
    await seed({ reset: process.argv.includes("--reset") });
  } catch (error) {
    console.error(`\nSeeding failed: ${error.message}`);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
}
