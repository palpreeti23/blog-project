import "dotenv/config";

function required(name) {
  const value = process.env[name];
  if (!value) {
    throw new Error(
      `Missing environment variable ${name}. Copy server/.env.example to server/.env and fill it in.`,
    );
  }
  return value;
}

const nodeEnv = process.env.NODE_ENV || "development";
const isProd = nodeEnv === "production";

const jwtSecret = required("JWT_SECRET");
if (isProd && (jwtSecret === "change-me" || jwtSecret.length < 32)) {
  throw new Error("JWT_SECRET must be a random string of at least 32 characters in production.");
}

const sameSite = (process.env.COOKIE_SAMESITE || "lax").toLowerCase();
if (!["lax", "strict", "none"].includes(sameSite)) {
  throw new Error('COOKIE_SAMESITE must be "lax", "strict" or "none".');
}

export const env = {
  nodeEnv,
  isProd,
  isTest: nodeEnv === "test",
  port: Number(process.env.PORT) || 4000,
  mongoUri: required("MONGODB_URI"),
  jwtSecret,
  jwtExpiresIn: process.env.JWT_EXPIRES_IN || "7d",
  clientUrls: (process.env.CLIENT_URL || "")
    .split(",")
    .map((url) => url.trim())
    .filter(Boolean),
  cookieSameSite: sameSite,
  // SameSite=None cookies are only accepted over HTTPS.
  cookieSecure: isProd || sameSite === "none",
  serveClient: process.env.SERVE_CLIENT === "true",
  cloudinary: {
    cloudName: process.env.CLOUDINARY_CLOUD_NAME || "",
    apiKey: process.env.CLOUDINARY_API_KEY || "",
    apiSecret: process.env.CLOUDINARY_API_SECRET || "",
    folder: process.env.CLOUDINARY_FOLDER || "blog",
  },
};
