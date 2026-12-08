import mongoose from "mongoose";
import { env } from "./env.js";

mongoose.set("strictQuery", true);
// Strip query operators ($gt, $ne, ...) from filters built from user input.
mongoose.set("sanitizeFilter", true);

export async function connectDB(uri = env.mongoUri) {
  await mongoose.connect(uri, { serverSelectionTimeoutMS: 10_000 });
  const { host, name } = mongoose.connection;
  console.log(`MongoDB connected: ${host}/${name}`);
}
