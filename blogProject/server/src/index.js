import { app } from "./app.js";
import { connectDB } from "./config/db.js";
import { env } from "./config/env.js";
import { ensureDefaultCategories } from "./services/category.service.js";

try {
  await connectDB();
  const added = await ensureDefaultCategories();
  if (added) console.log(`Added ${added} default categories`);
} catch (error) {
  console.error(`Could not connect to MongoDB at ${env.mongoUri.replace(/\/\/[^@]*@/, "//***@")}`);
  console.error(error.message);
  process.exit(1);
}

app.listen(env.port, () => {
  console.log(`API ready on http://localhost:${env.port}/api`);
});
