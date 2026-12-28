const env = require("../config/env");
const { Admin } = require("../models");
const AppError = require("../utils/AppError");
const { success } = require("../utils/response");
const {
  signAccessToken,
  signRefreshToken,
  verifyRefreshToken,
} = require("../utils/tokens");

function cookieOptions(maxAge) {
  return {
    httpOnly: true,
    secure: env.cookie.secure,
    sameSite: env.cookie.secure ? "none" : "lax",
    domain: env.cookie.domain,
    path: "/",
    maxAge,
  };
}

async function login(req, res, next) {
  try {
    const admin = await Admin.scope("withPassword").findOne({
      where: { email: String(req.body.email).trim().toLowerCase() },
    });
    if (!admin || !admin.isActive || !(await admin.verifyPassword(req.body.password))) {
      throw new AppError("Invalid email or password.", 401, "INVALID_CREDENTIALS");
    }

    admin.lastLoginAt = new Date();
    await admin.save();

    const accessToken = signAccessToken(admin);
    const refreshToken = signRefreshToken(admin);
    res.cookie("accessToken", accessToken, cookieOptions(15 * 60 * 1000));
    res.cookie("refreshToken", refreshToken, cookieOptions(7 * 24 * 60 * 60 * 1000));

    return success(res, {
      admin: {
        id: admin.id,
        name: admin.name,
        email: admin.email,
        role: admin.role,
      },
    });
  } catch (error) {
    return next(error);
  }
}

async function refresh(req, res, next) {
  try {
    const token = req.cookies?.refreshToken;
    if (!token) throw new AppError("Refresh session is missing.", 401, "AUTH_REQUIRED");

    const payload = verifyRefreshToken(token);
    const admin = await Admin.findByPk(payload.sub);
    if (!admin || !admin.isActive) {
      throw new AppError("The administrator account is inactive.", 401, "AUTH_INVALID");
    }

    res.cookie(
      "accessToken",
      signAccessToken(admin),
      cookieOptions(15 * 60 * 1000),
    );
    return success(res, { authenticated: true });
  } catch (error) {
    if (error.name === "JsonWebTokenError" || error.name === "TokenExpiredError") {
      return next(new AppError("Refresh session is invalid or expired.", 401, "AUTH_INVALID"));
    }
    return next(error);
  }
}

async function me(req, res) {
  return success(res, {
    admin: {
      id: req.admin.id,
      name: req.admin.name,
      email: req.admin.email,
      role: req.admin.role,
    },
  });
}

function logout(req, res) {
  res.clearCookie("accessToken", { path: "/", domain: env.cookie.domain });
  res.clearCookie("refreshToken", { path: "/", domain: env.cookie.domain });
  return success(res, { authenticated: false });
}

module.exports = { login, refresh, me, logout };
