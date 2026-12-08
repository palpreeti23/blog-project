import mongoose from "mongoose";

export class HttpError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

const OBJECT_ID = /^[a-f\d]{24}$/i;

export function isObjectId(value) {
  return typeof value === "string" && OBJECT_ID.test(value);
}

export function toObjectId(value, what = "Resource") {
  if (!isObjectId(value)) throw new HttpError(404, `${what} not found`);
  return new mongoose.Types.ObjectId(value);
}

/**
 * Read a string field from a request body. Rejects non-strings (objects,
 * arrays), so values can't smuggle query operators into the database.
 */
export function readString(value, label, { required = true, min = 0, max = 10_000, trim = true } = {}) {
  if (value === undefined || value === null || value === "") {
    if (required) throw new HttpError(400, `${label} is required`);
    return undefined;
  }
  if (typeof value !== "string") throw new HttpError(400, `${label} must be text`);
  const result = trim ? value.trim() : value;
  if (required && result.length === 0) throw new HttpError(400, `${label} is required`);
  if (result.length < min) throw new HttpError(400, `${label} must be at least ${min} characters`);
  if (result.length > max) throw new HttpError(400, `${label} must be at most ${max} characters`);
  return result;
}

/** Same field names the frontend has always used: $id, $createdAt, $updatedAt. */
export function clientShape(hiddenFields = []) {
  return {
    versionKey: false,
    transform(_doc, ret) {
      ret.$id = String(ret._id);
      ret.$createdAt = ret.createdAt;
      ret.$updatedAt = ret.updatedAt;
      delete ret._id;
      delete ret.createdAt;
      delete ret.updatedAt;
      for (const field of hiddenFields) delete ret[field];
      return ret;
    },
  };
}
