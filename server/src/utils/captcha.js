const crypto = require("crypto");
const env = require("../config/env");

const CAPTCHA_COOKIE_NAME = "ghs_q_captcha";
const VISITOR_COOKIE_NAME = "ghs_q_browser";
const INTERACTION_COOKIE_NAME = "ghs_q_human";

const CAPTCHA_ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
const CAPTCHA_LENGTH = 5;
const CAPTCHA_TTL_MS = 10 * 60 * 1000;
const VISITOR_COOKIE_TTL_MS = 7 * 24 * 60 * 60 * 1000;
const MIN_FILL_TIME_MS = 2500;
const MAX_CONSUMED_ENTRIES = 5000;

const consumedChallenges = new Map();

function getCaptchaSecret() {
  return `${env.jwt.accessSecret}:quotation-captcha`;
}

function sha256Hex(value) {
  return crypto.createHash("sha256").update(String(value ?? "")).digest("hex");
}

function signPayload(payload) {
  return crypto
    .createHmac("sha256", getCaptchaSecret())
    .update(payload)
    .digest("base64url");
}

function safeEqual(a, b) {
  const bufA = Buffer.from(String(a ?? ""), "utf8");
  const bufB = Buffer.from(String(b ?? ""), "utf8");
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

function captchaCookieOptions(maxAge = CAPTCHA_TTL_MS) {
  return {
    httpOnly: true,
    secure: env.cookie.secure,
    sameSite: env.cookie.secure ? "none" : "lax",
    domain: env.cookie.domain,
    path: "/",
    maxAge,
  };
}

function clearCaptchaCookieOptions() {
  return {
    httpOnly: true,
    secure: env.cookie.secure,
    sameSite: env.cookie.secure ? "none" : "lax",
    domain: env.cookie.domain,
    path: "/",
  };
}

function generateCode(length = CAPTCHA_LENGTH) {
  let result = "";
  for (let i = 0; i < length; i += 1) {
    result += CAPTCHA_ALPHABET[crypto.randomInt(CAPTCHA_ALPHABET.length)];
  }
  return result;
}

function generateCaptchaSvg(code) {
  const width = 196;
  const height = 56;
  const inks = ["#123522", "#0c4a26", "#1d4b31", "#0f3d23", "#18462c"];
  const lineColors = ["#a9cbb4", "#8db99c", "#bdd6c5"];

  const noiseLines = Array.from({ length: 5 }, (_, index) => {
    const x1 = crypto.randomInt(0, 40);
    const y1 = crypto.randomInt(8, height - 8);
    const cx1 = crypto.randomInt(45, 95);
    const cy1 = crypto.randomInt(4, height - 4);
    const cx2 = crypto.randomInt(100, 150);
    const cy2 = crypto.randomInt(4, height - 4);
    const x2 = crypto.randomInt(width - 36, width);
    const y2 = crypto.randomInt(8, height - 8);
    const stroke = lineColors[index % lineColors.length];
    const strokeWidth = (1 + crypto.randomInt(0, 10) / 10).toFixed(1);
    return `<path d="M${x1},${y1} C${cx1},${cy1} ${cx2},${cy2} ${x2},${y2}" fill="none" stroke="${stroke}" stroke-width="${strokeWidth}" opacity="0.72"/>`;
  }).join("");

  const noiseDots = Array.from({ length: 24 }, () => {
    const cx = crypto.randomInt(6, width - 6);
    const cy = crypto.randomInt(6, height - 6);
    const r = (0.8 + crypto.randomInt(0, 12) / 10).toFixed(1);
    const fill = lineColors[crypto.randomInt(lineColors.length)];
    return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${fill}" opacity="0.65"/>`;
  }).join("");

  const step = (width - 36) / code.length;
  const glyphs = [...code]
    .map((char, index) => {
      const x = Math.round(24 + index * step + crypto.randomInt(-3, 4));
      const y = Math.round(37 + crypto.randomInt(-4, 5));
      const angle = crypto.randomInt(-16, 17);
      const size = crypto.randomInt(26, 31);
      const fill = inks[crypto.randomInt(inks.length)];
      return `<text x="${x}" y="${y}" fill="${fill}" font-family="ui-monospace, SFMono-Regular, Menlo, Consolas, monospace" font-size="${size}" font-weight="700" text-anchor="middle" transform="rotate(${angle} ${x} ${y})">${char}</text>`;
    })
    .join("");

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}" role="img" aria-label="Security verification code">
  <rect width="${width}" height="${height}" rx="8" fill="#f3f7f4"/>
  ${noiseLines}
  ${noiseDots}
  ${glyphs}
</svg>`;
}

function createBrowserCookie(now = Date.now()) {
  const browserId = crypto.randomUUID();
  const body = `${browserId}.${now}`;
  const sig = signPayload(`browser:${body}`);
  return `${body}.${sig}`;
}

function verifyBrowserCookie(cookieValue, now = Date.now()) {
  if (typeof cookieValue !== "string" || !cookieValue) return false;
  const parts = cookieValue.split(".");
  if (parts.length !== 3) return false;
  const [browserId, issuedAtRaw, sig] = parts;
  if (!browserId || !/^\d+$/.test(issuedAtRaw) || !sig) return false;
  const issuedAt = Number(issuedAtRaw);
  if (!Number.isFinite(issuedAt) || issuedAt > now + 60_000) return false;
  if (now - issuedAt > VISITOR_COOKIE_TTL_MS) return false;
  const expected = signPayload(`browser:${browserId}.${issuedAtRaw}`);
  return safeEqual(sig, expected);
}

function pruneConsumedChallenges(now = Date.now()) {
  for (const [id, expiresAt] of consumedChallenges.entries()) {
    if (expiresAt <= now) {
      consumedChallenges.delete(id);
    }
  }
  while (consumedChallenges.size > MAX_CONSUMED_ENTRIES) {
    const oldestKey = consumedChallenges.keys().next().value;
    if (!oldestKey) break;
    consumedChallenges.delete(oldestKey);
  }
}

function createCaptchaChallenge({ userAgent = "", now = Date.now(), code } = {}) {
  const answer = String(code || generateCode()).trim().toUpperCase();
  const challengeId = crypto.randomUUID();
  const issuedAt = now;
  const expiresAt = now + CAPTCHA_TTL_MS;
  const answerHash = sha256Hex(`${challengeId}:${answer}`);
  const uaHash = sha256Hex(String(userAgent || "").slice(0, 256)).slice(0, 24);

  const payload = `${challengeId}.${issuedAt}.${expiresAt}.${answerHash}.${uaHash}`;
  const signature = signPayload(`captcha:${payload}`);
  const cookieValue = `${payload}.${signature}`;

  // Public token binds the form submission to the server-issued HttpOnly cookie without exposing the answer.
  const tokenSig = signPayload(`token:${challengeId}.${expiresAt}`);
  const token = `${challengeId}.${tokenSig}`;

  const svg = generateCaptchaSvg(answer);
  const imageDataUrl = `data:image/svg+xml;base64,${Buffer.from(svg, "utf8").toString("base64")}`;

  return {
    token,
    imageDataUrl,
    expiresAt: new Date(expiresAt).toISOString(),
    cookieValue,
    challengeId,
    answer,
  };
}

function parseAndVerifyCookie(cookieValue) {
  if (typeof cookieValue !== "string" || !cookieValue) return null;
  const parts = cookieValue.split(".");
  if (parts.length !== 6) return null;
  const [challengeId, issuedAtRaw, expiresAtRaw, answerHash, uaHash, sig] = parts;
  if (!challengeId || !/^\d+$/.test(issuedAtRaw) || !/^\d+$/.test(expiresAtRaw)) {
    return null;
  }
  const payload = `${challengeId}.${issuedAtRaw}.${expiresAtRaw}.${answerHash}.${uaHash}`;
  const expectedSig = signPayload(`captcha:${payload}`);
  if (!safeEqual(sig, expectedSig)) return null;

  return {
    challengeId,
    issuedAt: Number(issuedAtRaw),
    expiresAt: Number(expiresAtRaw),
    answerHash,
    uaHash,
  };
}

function verifyCaptchaSubmission({
  answer,
  token,
  cookieValue,
  browserCookieValue,
  interactionCookieValue,
  honeypot,
  userAgent = "",
  now = Date.now(),
  consume = true,
}) {
  if (String(honeypot || "").trim().length > 0) {
    return {
      ok: false,
      code: "BOT_DETECTED",
      message: "Unable to verify this request. Please contact us by phone or email.",
    };
  }

  const normalizedAnswer = String(answer || "").trim().toUpperCase();
  const normalizedToken = String(token || "").trim();
  if (!normalizedAnswer || !normalizedToken) {
    return {
      ok: false,
      code: "CAPTCHA_REQUIRED",
      message: "Please enter the security verification code before submitting.",
    };
  }

  if (!cookieValue) {
    return {
      ok: false,
      code: "CAPTCHA_COOKIE_MISSING",
      message:
        "Browser verification cookie is missing. Please enable cookies, refresh the security check, and try again.",
    };
  }

  const parsed = parseAndVerifyCookie(cookieValue);
  if (!parsed) {
    return {
      ok: false,
      code: "CAPTCHA_INVALID",
      message: "Security verification session is invalid. Please refresh the code and try again.",
    };
  }

  if (parsed.expiresAt <= now) {
    return {
      ok: false,
      code: "CAPTCHA_EXPIRED",
      message: "The security verification code expired. Please enter the new code and try again.",
    };
  }

  const expectedTokenSig = signPayload(`token:${parsed.challengeId}.${parsed.expiresAt}`);
  const expectedToken = `${parsed.challengeId}.${expectedTokenSig}`;
  if (!safeEqual(normalizedToken, expectedToken)) {
    return {
      ok: false,
      code: "CAPTCHA_INVALID",
      message: "Security verification token does not match this browser session. Please refresh the code.",
    };
  }

  const currentUaHash = sha256Hex(String(userAgent || "").slice(0, 256)).slice(0, 24);
  if (!safeEqual(parsed.uaHash, currentUaHash)) {
    return {
      ok: false,
      code: "CAPTCHA_INVALID",
      message: "Browser verification failed. Please refresh the security code and try again.",
    };
  }

  pruneConsumedChallenges(now);
  if (consumedChallenges.has(parsed.challengeId)) {
    return {
      ok: false,
      code: "CAPTCHA_REPLAYED",
      message: "This security verification code was already used. Please enter a new code.",
    };
  }

  if (now - parsed.issuedAt < MIN_FILL_TIME_MS) {
    return {
      ok: false,
      code: "CAPTCHA_TOO_FAST",
      message: "Please take a moment to review your request, then enter the security code and submit again.",
    };
  }

  const suppliedAnswerHash = sha256Hex(`${parsed.challengeId}:${normalizedAnswer}`);
  if (!safeEqual(suppliedAnswerHash, parsed.answerHash)) {
    return {
      ok: false,
      code: "CAPTCHA_INVALID",
      message: "The security verification code did not match. Please try again.",
    };
  }

  if (consume) {
    consumedChallenges.set(parsed.challengeId, parsed.expiresAt);
  }

  return {
    ok: true,
    challengeId: parsed.challengeId,
    cookiesRead: {
      challengeCookieValid: true,
      browserCookieValid: verifyBrowserCookie(browserCookieValue, now),
      interactionCookiePresent: interactionCookieValue === "1",
    },
  };
}

module.exports = {
  CAPTCHA_COOKIE_NAME,
  VISITOR_COOKIE_NAME,
  INTERACTION_COOKIE_NAME,
  CAPTCHA_TTL_MS,
  VISITOR_COOKIE_TTL_MS,
  MIN_FILL_TIME_MS,
  captchaCookieOptions,
  clearCaptchaCookieOptions,
  createBrowserCookie,
  verifyBrowserCookie,
  createCaptchaChallenge,
  verifyCaptchaSubmission,
};
