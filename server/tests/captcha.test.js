process.env.NODE_ENV = "test";
const test = require("node:test");
const assert = require("node:assert/strict");

const app = require("../src/app");
const {
  CAPTCHA_COOKIE_NAME,
  VISITOR_COOKIE_NAME,
  INTERACTION_COOKIE_NAME,
  MIN_FILL_TIME_MS,
  CAPTCHA_TTL_MS,
  createBrowserCookie,
  createCaptchaChallenge,
  verifyCaptchaSubmission,
} = require("../src/utils/captcha");

test("GET /api/v1/quotations/captcha returns SVG challenge and sets HttpOnly cookies", async () => {
  const server = app.listen(0);
  await new Promise((resolve) => server.once("listening", resolve));
  const address = server.address();

  try {
    const response = await fetch(
      `http://127.0.0.1:${address.port}/api/v1/quotations/captcha`,
      { headers: { "User-Agent": "TestBrowser/1.0" } },
    );
    assert.equal(response.status, 200);
    assert.equal(response.headers.get("cache-control"), "no-store");

    const setCookies = response.headers.getSetCookie();
    assert.ok(
      setCookies.some((cookie) => cookie.startsWith(`${CAPTCHA_COOKIE_NAME}=`) && /httponly/i.test(cookie)),
      "Expected HttpOnly challenge cookie",
    );
    assert.ok(
      setCookies.some((cookie) => cookie.startsWith(`${VISITOR_COOKIE_NAME}=`) && /httponly/i.test(cookie)),
      "Expected HttpOnly browser cookie",
    );

    const body = await response.json();
    assert.equal(body.success, true);
    assert.ok(body.data.captchaToken);
    assert.match(body.data.imageDataUrl, /^data:image\/svg\+xml;base64,/);
    assert.equal("answer" in body.data, false);
  } finally {
    await new Promise((resolve, reject) =>
      server.close((error) => (error ? reject(error) : resolve())),
    );
  }
});

test("POST /api/v1/quotations rejects submissions without captcha cookie", async () => {
  const server = app.listen(0);
  await new Promise((resolve) => server.once("listening", resolve));
  const address = server.address();

  try {
    const response = await fetch(`http://127.0.0.1:${address.port}/api/v1/quotations`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "User-Agent": "TestBrowser/1.0",
      },
      body: JSON.stringify({
        customerName: "Real User",
        email: "user@example.com",
        serviceCategory: "Green Heaven Security Service",
        serviceLocation: "Dhaka",
        message: "Need security guards for our office building.",
        captchaToken: "fake.token",
        captchaAnswer: "ABCDE",
      }),
    });

    assert.equal(response.status, 400);
    const body = await response.json();
    assert.equal(body.success, false);
    assert.equal(body.error.code, "CAPTCHA_COOKIE_MISSING");
  } finally {
    await new Promise((resolve, reject) =>
      server.close((error) => (error ? reject(error) : resolve())),
    );
  }
});

test("verifyCaptchaSubmission enforces honeypot, timing, cookies, answer, UA, and one-time use", () => {
  const ua = "Mozilla/5.0 UnitTest";
  const now = 1_800_000_000_000;
  const challenge = createCaptchaChallenge({ userAgent: ua, now, code: "AB23C" });
  const browserCookie = createBrowserCookie(now);

  // Honeypot triggered
  const botResult = verifyCaptchaSubmission({
    answer: "AB23C",
    token: challenge.token,
    cookieValue: challenge.cookieValue,
    browserCookieValue: browserCookie,
    interactionCookieValue: "1",
    honeypot: "https://spam.example",
    userAgent: ua,
    now: now + MIN_FILL_TIME_MS + 100,
  });
  assert.equal(botResult.ok, false);
  assert.equal(botResult.code, "BOT_DETECTED");

  // Too fast
  const fastResult = verifyCaptchaSubmission({
    answer: "AB23C",
    token: challenge.token,
    cookieValue: challenge.cookieValue,
    browserCookieValue: browserCookie,
    userAgent: ua,
    now: now + 500,
  });
  assert.equal(fastResult.ok, false);
  assert.equal(fastResult.code, "CAPTCHA_TOO_FAST");

  // Wrong answer
  const wrongResult = verifyCaptchaSubmission({
    answer: "ZZZZZ",
    token: challenge.token,
    cookieValue: challenge.cookieValue,
    browserCookieValue: browserCookie,
    userAgent: ua,
    now: now + MIN_FILL_TIME_MS + 100,
  });
  assert.equal(wrongResult.ok, false);
  assert.equal(wrongResult.code, "CAPTCHA_INVALID");

  // Different User-Agent
  const uaResult = verifyCaptchaSubmission({
    answer: "AB23C",
    token: challenge.token,
    cookieValue: challenge.cookieValue,
    browserCookieValue: browserCookie,
    userAgent: "curl/8.0",
    now: now + MIN_FILL_TIME_MS + 100,
  });
  assert.equal(uaResult.ok, false);
  assert.equal(uaResult.code, "CAPTCHA_INVALID");

  // Expired challenge
  const expiredResult = verifyCaptchaSubmission({
    answer: "AB23C",
    token: challenge.token,
    cookieValue: challenge.cookieValue,
    browserCookieValue: browserCookie,
    userAgent: ua,
    now: now + CAPTCHA_TTL_MS + 1000,
  });
  assert.equal(expiredResult.ok, false);
  assert.equal(expiredResult.code, "CAPTCHA_EXPIRED");

  // Valid submission (case-insensitive) reads browser + interaction cookies
  const okResult = verifyCaptchaSubmission({
    answer: "ab23c",
    token: challenge.token,
    cookieValue: challenge.cookieValue,
    browserCookieValue: browserCookie,
    interactionCookieValue: "1",
    userAgent: ua,
    now: now + MIN_FILL_TIME_MS + 100,
  });
  assert.equal(okResult.ok, true);
  assert.deepEqual(okResult.cookiesRead, {
    challengeCookieValid: true,
    browserCookieValid: true,
    interactionCookiePresent: true,
  });

  // Replay rejected
  const replayResult = verifyCaptchaSubmission({
    answer: "AB23C",
    token: challenge.token,
    cookieValue: challenge.cookieValue,
    browserCookieValue: browserCookie,
    interactionCookieValue: "1",
    userAgent: ua,
    now: now + MIN_FILL_TIME_MS + 200,
  });
  assert.equal(replayResult.ok, false);
  assert.equal(replayResult.code, "CAPTCHA_REPLAYED");

  // Unused constant import sanity check
  assert.equal(INTERACTION_COOKIE_NAME, "ghs_q_human");
});
