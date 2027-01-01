const AppError = require("../utils/AppError");
const logger = require("../utils/logger");
const quotationService = require("../services/quotation.service");
const {
  CAPTCHA_COOKIE_NAME,
  VISITOR_COOKIE_NAME,
  INTERACTION_COOKIE_NAME,
  clearCaptchaCookieOptions,
  verifyCaptchaSubmission,
} = require("../utils/captcha");

const CLEAR_COOKIE_ON_CODES = new Set([
  "CAPTCHA_EXPIRED",
  "CAPTCHA_REPLAYED",
  "BOT_DETECTED",
]);

function verifyQuotationCaptcha(req, res, next) {
  const result = verifyCaptchaSubmission({
    answer: req.body?.captchaAnswer,
    token: req.body?.captchaToken,
    cookieValue: req.cookies?.[CAPTCHA_COOKIE_NAME],
    browserCookieValue: req.cookies?.[VISITOR_COOKIE_NAME],
    interactionCookieValue: req.cookies?.[INTERACTION_COOKIE_NAME],
    honeypot: req.body?.website,
    userAgent: req.get("user-agent") || "",
  });

  if (!result.ok) {
    quotationService.removeFiles(req.files);
    if (CLEAR_COOKIE_ON_CODES.has(result.code)) {
      res.clearCookie(CAPTCHA_COOKIE_NAME, clearCaptchaCookieOptions());
    }
    logger.warn("Quotation verification blocked", {
      requestId: req.id,
      code: result.code,
      hasChallengeCookie: Boolean(req.cookies?.[CAPTCHA_COOKIE_NAME]),
      hasBrowserCookie: Boolean(req.cookies?.[VISITOR_COOKIE_NAME]),
      hasInteractionCookie: req.cookies?.[INTERACTION_COOKIE_NAME] === "1",
    });
    return next(new AppError(result.message, 400, result.code));
  }

  req.humanVerification = result.cookiesRead;
  res.clearCookie(CAPTCHA_COOKIE_NAME, clearCaptchaCookieOptions());
  return next();
}

module.exports = { verifyQuotationCaptcha };
