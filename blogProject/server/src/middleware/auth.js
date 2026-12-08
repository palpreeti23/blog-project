import jwt from "jsonwebtoken";
import { env } from "../config/env.js";
import { User } from "../models/User.js";
import { HttpError } from "../utils/http.js";

export const AUTH_COOKIE = "token";

function cookieOptions() {
  return {
    httpOnly: true,
    secure: env.cookieSecure,
    sameSite: env.cookieSameSite,
    path: "/",
  };
}

export function setAuthCookie(res, user) {
  const token = jwt.sign({ sub: String(user._id) }, env.jwtSecret, {
    expiresIn: env.jwtExpiresIn,
  });
  const { exp } = jwt.decode(token);
  res.cookie(AUTH_COOKIE, token, { ...cookieOptions(), expires: new Date(exp * 1000) });
}

export function clearAuthCookie(res) {
  res.clearCookie(AUTH_COOKIE, cookieOptions());
}

/** Rejects the request with 401 unless it carries a valid login cookie. Sets req.user. */
export async function requireAuth(req, _res, next) {
  const token = req.cookies?.[AUTH_COOKIE];
  if (!token) throw new HttpError(401, "Please log in to continue");

  let payload;
  try {
    payload = jwt.verify(token, env.jwtSecret);
  } catch {
    throw new HttpError(401, "Your session has expired, please log in again");
  }

  const user = await User.findById(payload.sub);
  if (!user) throw new HttpError(401, "Please log in to continue");

  req.user = user;
  next();
}

export function assertOwner(req, ownerId, what = "this") {
  if (String(ownerId) !== String(req.user._id)) {
    throw new HttpError(403, `You are not allowed to change ${what}`);
  }
}
