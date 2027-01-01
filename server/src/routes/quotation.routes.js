const express = require("express");
const { rateLimit } = require("express-rate-limit");
const upload = require("../middleware/upload.middleware");
const validateRequest = require("../middleware/validation.middleware");
const { verifyQuotationCaptcha } = require("../middleware/captcha.middleware");
const controller = require("../controllers/quotation.controller");
const {
  publicQuotationValidation,
  publicReferenceValidation,
} = require("../validators/quotation.validator");

const router = express.Router();

const submissionLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 5,
  standardHeaders: "draft-8",
  legacyHeaders: false,
  message: {
    success: false,
    error: {
      code: "RATE_LIMITED",
      message: "Too many quotation requests. Please try again later.",
    },
  },
});

const captchaLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 30,
  standardHeaders: "draft-8",
  legacyHeaders: false,
  message: {
    success: false,
    error: {
      code: "RATE_LIMITED",
      message: "Too many verification requests. Please try again later.",
    },
  },
});

router.get("/captcha", captchaLimiter, controller.getCaptcha);

router.post(
  "/",
  submissionLimiter,
  upload.array("attachments", 5),
  publicQuotationValidation,
  validateRequest,
  verifyQuotationCaptcha,
  controller.create,
);

router.get(
  "/:reference",
  publicReferenceValidation,
  validateRequest,
  controller.findByReference,
);

module.exports = router;
