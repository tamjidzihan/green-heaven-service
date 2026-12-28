const jwt = require("jsonwebtoken");
const env = require("../config/env");

function signAccessToken(admin) {
  return jwt.sign(
    { sub: String(admin.id), role: admin.role },
    env.jwt.accessSecret,
    { expiresIn: env.jwt.accessTtl },
  );
}

function signRefreshToken(admin) {
  return jwt.sign(
    { sub: String(admin.id), type: "refresh" },
    env.jwt.refreshSecret,
    { expiresIn: env.jwt.refreshTtl },
  );
}

function verifyRefreshToken(token) {
  return jwt.verify(token, env.jwt.refreshSecret);
}

module.exports = { signAccessToken, signRefreshToken, verifyRefreshToken };
