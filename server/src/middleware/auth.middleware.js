const jwt = require("jsonwebtoken");
const env = require("../config/env");
const { Admin } = require("../models");
const AppError = require("../utils/AppError");

function readAccessToken(req) {
  if (req.cookies?.accessToken) return req.cookies.accessToken;
  const authorization = req.headers.authorization;
  if (authorization?.startsWith("Bearer ")) return authorization.slice(7);
  return null;
}

async function requireAuth(req, res, next) {
  try {
    const token = readAccessToken(req);
    if (!token) {
      throw new AppError("Authentication is required.", 401, "AUTH_REQUIRED");
    }

    const payload = jwt.verify(token, env.jwt.accessSecret);
    const admin = await Admin.findByPk(payload.sub);
    if (!admin || !admin.isActive) {
      throw new AppError("The administrator account is inactive.", 401, "AUTH_INVALID");
    }

    req.admin = admin;
    return next();
  } catch (error) {
    if (error.name === "JsonWebTokenError" || error.name === "TokenExpiredError") {
      return next(new AppError("Authentication is invalid or expired.", 401, "AUTH_INVALID"));
    }
    return next(error);
  }
}

function requireSuperAdmin(req, res, next) {
  if (req.admin.role !== "super_admin") {
    return next(new AppError("Super administrator access is required.", 403, "FORBIDDEN"));
  }
  return next();
}

module.exports = { requireAuth, requireSuperAdmin };
