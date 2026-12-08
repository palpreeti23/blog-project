import path from "node:path";
import express from "express";
import cookieParser from "cookie-parser";
import cors from "cors";
import helmet from "helmet";
import { env } from "./config/env.js";
import { errorHandler } from "./middleware/errors.js";
import apiRoutes from "./routes/index.js";

export const app = express();

app.set("trust proxy", 1);
app.disable("x-powered-by");

app.use(
  helmet({
    // The frontend loads fonts, TinyMCE and images from other origins.
    contentSecurityPolicy: false,
    crossOriginResourcePolicy: { policy: "cross-origin" },
  }),
);
if (env.clientUrls.length) {
  app.use(cors({ origin: env.clientUrls, credentials: true }));
}
app.use(express.json({ limit: "1mb" }));
app.use(cookieParser());

app.use("/api", apiRoutes);

// Production: serve the built React app (client/dist) from the same server.
if (env.serveClient) {
  const dist = path.resolve(import.meta.dirname, "../../client/dist");
  app.use(express.static(dist, { index: false }));
  app.get(/^(?!\/api).*/, (_req, res) => res.sendFile(path.join(dist, "index.html")));
}

app.use(errorHandler);
