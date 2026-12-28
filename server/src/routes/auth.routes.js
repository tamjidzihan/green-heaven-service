const express = require("express");
const { rateLimit } = require("express-rate-limit");
const validateRequest = require("../middleware/validation.middleware");
const { requireAuth } = require("../middleware/auth.middleware");
const controller = require("../controllers/auth.controller");
const { loginValidation } = require("../validators/auth.validator");

const router = express.Router();

const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  standardHeaders: "draft-8",
  legacyHeaders: false,
  skipSuccessfulRequests: true,
  message: {
    success: false,
    error: {
      code: "RATE_LIMITED",
      message: "Too many login attempts. Please try again later.",
    },
  },
});

router.post("/login", loginLimiter, loginValidation, validateRequest, controller.login);
router.post("/logout", controller.logout);
router.post("/refresh", controller.refresh);
router.get("/me", requireAuth, controller.me);

module.exports = router;
