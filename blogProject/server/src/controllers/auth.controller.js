import bcrypt from "bcryptjs";
import { User } from "../models/User.js";
import { clearAuthCookie, setAuthCookie } from "../middleware/auth.js";
import { HttpError, readString } from "../utils/http.js";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MIN_PASSWORD = 8;

function readCredentials(body = {}) {
  const email = readString(body.email, "Email", { max: 254 }).toLowerCase();
  if (!EMAIL.test(email)) throw new HttpError(400, "Please enter a valid email address");
  const password = readString(body.password, "Password", { trim: false, max: 256 });
  return { email, password };
}

// POST /api/auth/signup
export async function signup(req, res) {
  const name = readString(req.body?.name, "Name", { max: 128 });
  const { email, password } = readCredentials(req.body);
  if (password.length < MIN_PASSWORD) {
    throw new HttpError(400, `Password must be at least ${MIN_PASSWORD} characters`);
  }

  if (await User.exists({ email })) {
    throw new HttpError(409, "An account with this email already exists");
  }

  const user = await User.create({
    name,
    email,
    passwordHash: await bcrypt.hash(password, 12),
  });

  setAuthCookie(res, user);
  res.status(201).json(user);
}

// POST /api/auth/login
export async function login(req, res) {
  const { email, password } = readCredentials(req.body);

  const user = await User.findOne({ email });
  const valid = user && (await bcrypt.compare(password, user.passwordHash));
  if (!valid) throw new HttpError(401, "Invalid email or password");

  setAuthCookie(res, user);
  res.json(user);
}

// GET /api/auth/me
export function getCurrentUser(req, res) {
  res.json(req.user);
}

// POST /api/auth/logout
export function logout(_req, res) {
  clearAuthCookie(res);
  res.status(204).end();
}
