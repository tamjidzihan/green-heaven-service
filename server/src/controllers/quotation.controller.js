const quotationService = require("../services/quotation.service");
const { sendQuotationEmails } = require("../services/email.service");
const { success } = require("../utils/response");
const {
  CAPTCHA_COOKIE_NAME,
  VISITOR_COOKIE_NAME,
  CAPTCHA_TTL_MS,
  VISITOR_COOKIE_TTL_MS,
  captchaCookieOptions,
  createBrowserCookie,
  verifyBrowserCookie,
  createCaptchaChallenge,
} = require("../utils/captcha");

function getCaptcha(req, res) {
  const challenge = createCaptchaChallenge({
    userAgent: req.get("user-agent") || "",
  });

  res.setHeader("Cache-Control", "no-store");
  res.cookie(
    CAPTCHA_COOKIE_NAME,
    challenge.cookieValue,
    captchaCookieOptions(CAPTCHA_TTL_MS),
  );

  if (!verifyBrowserCookie(req.cookies?.[VISITOR_COOKIE_NAME])) {
    res.cookie(
      VISITOR_COOKIE_NAME,
      createBrowserCookie(),
      captchaCookieOptions(VISITOR_COOKIE_TTL_MS),
    );
  }

  return success(res, {
    captchaToken: challenge.token,
    imageDataUrl: challenge.imageDataUrl,
    expiresAt: challenge.expiresAt,
  });
}

async function create(req, res, next) {
  try {
    const serviceCategory = String(req.body.serviceCategory || "").trim();
    const payload = {
      customerName: String(req.body.customerName || "").trim(),
      companyName: String(req.body.companyName || "").trim() || null,
      email: String(req.body.email || "").trim().toLowerCase() || null,
      phone: String(req.body.phone || "").trim() || null,
      serviceCategory,
      serviceLocation: String(req.body.serviceLocation || "").trim(),
      subject: String(req.body.subject || "").trim() || `Quotation request: ${serviceCategory}`,
      message: String(req.body.message || "").trim(),
    };

    const quotation = await quotationService.createQuotation(payload, req.files);
    await sendQuotationEmails(quotation);

    return success(
      res,
      {
        referenceNumber: quotation.referenceNumber,
        status: quotation.status,
        createdAt: quotation.createdAt,
      },
      201,
    );
  } catch (error) {
    quotationService.removeFiles(req.files);
    return next(error);
  }
}

async function findByReference(req, res, next) {
  try {
    const quotation = await quotationService.findPublicByReference(
      req.params.reference,
      req.query.email,
    );
    return success(res, quotation);
  } catch (error) {
    return next(error);
  }
}

module.exports = { getCaptcha, create, findByReference };
