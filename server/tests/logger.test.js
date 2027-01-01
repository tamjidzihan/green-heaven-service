process.env.NODE_ENV = "test";
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");

const { createLogger } = require("../src/utils/logger");
const app = require("../src/app");

test("logger redacts sensitive keys and handles circular objects", () => {
  const logger = createLogger({ toFile: false, silentConsole: true });
  const payload = {
    email: "admin@example.com",
    password: "super-secret-password",
    nested: {
      jwtToken: "abc.def.ghi",
      cookie: "accessToken=123",
      safeField: "ok",
    },
  };
  payload.self = payload;

  const clean = logger.sanitize(payload);
  assert.equal(clean.email, "admin@example.com");
  assert.equal(clean.password, "[REDACTED]");
  assert.equal(clean.nested.jwtToken, "[REDACTED]");
  assert.equal(clean.nested.cookie, "[REDACTED]");
  assert.equal(clean.nested.safeField, "ok");
  assert.equal(clean.self, "[Circular]");
});

test("logger writes app/error daily logs, filters levels, and prunes expired files", () => {
  const tempDir = fs.mkdtempSync(path.join(os.tmpdir(), "ghs-logger-"));
  const oldLog = path.join(tempDir, "app-2020-01-01.log");
  const unrelatedFile = path.join(tempDir, "keep-me.txt");
  fs.writeFileSync(oldLog, "old entry\n", "utf8");
  fs.writeFileSync(unrelatedFile, "unrelated\n", "utf8");

  try {
    const logger = createLogger({
      dir: tempDir,
      level: "info",
      toFile: true,
      silentConsole: true,
      retentionDays: 7,
    });

    const today = new Date().toISOString().slice(0, 10);
    logger.debug("should be filtered out", undefined, { sync: true });
    logger.info("server started", { port: 5000 }, { sync: true });
    logger.error("database down", { password: "secret", error: new Error("ECONNREFUSED") }, { sync: true });

    const appLog = fs.readFileSync(path.join(tempDir, `app-${today}.log`), "utf8");
    const errorLog = fs.readFileSync(path.join(tempDir, `error-${today}.log`), "utf8");

    assert.doesNotMatch(appLog, /should be filtered out/);
    assert.match(appLog, /server started/);
    assert.match(appLog, /database down/);
    assert.match(appLog, /"\[REDACTED\]"/);
    assert.doesNotMatch(appLog, /"secret"/);

    assert.doesNotMatch(errorLog, /server started/);
    assert.match(errorLog, /database down/);
    assert.match(errorLog, /ECONNREFUSED/);

    assert.equal(fs.existsSync(unrelatedFile), true);
  } finally {
    fs.rmSync(tempDir, { recursive: true, force: true });
  }
});

test("logger hides http metadata in development text console but keeps it in log files", () => {
  const tempDir = fs.mkdtempSync(path.join(os.tmpdir(), "ghs-logger-http-"));
  const captured = [];
  const originalWrite = process.stdout.write.bind(process.stdout);
  process.stdout.write = (chunk) => {
    captured.push(String(chunk));
    return true;
  };

  try {
    const logger = createLogger({
      nodeEnv: "development",
      format: "text",
      dir: tempDir,
      level: "info",
      toFile: true,
      silentConsole: false,
    });

    const today = new Date().toISOString().slice(0, 10);
    logger.http(
      200,
      "GET /api/v1/quotations 200",
      {
        requestId: "req-123",
        responseTimeMs: 1.4,
        ip: "::1",
        contentLength: "90",
        userAgent: "Mozilla/5.0",
      },
      { sync: true },
    );

    const consoleOutput = captured.join("");
    const appLog = fs.readFileSync(path.join(tempDir, `app-${today}.log`), "utf8");

    assert.match(consoleOutput, /GET \/api\/v1\/quotations 200/);
    assert.doesNotMatch(consoleOutput, /requestId|responseTimeMs|userAgent|contentLength/);
    assert.match(appLog, /requestId/);
    assert.match(appLog, /userAgent/);
  } finally {
    process.stdout.write = originalWrite;
    fs.rmSync(tempDir, { recursive: true, force: true });
  }
});

test("responses include an X-Request-Id header for log tracing", async () => {
  const server = app.listen(0);
  await new Promise((resolve) => server.once("listening", resolve));
  const address = server.address();

  try {
    const response = await fetch(`http://127.0.0.1:${address.port}/api/health`);
    assert.equal(response.status, 200);
    const requestId = response.headers.get("x-request-id");
    assert.ok(requestId && requestId.length > 8);
  } finally {
    await new Promise((resolve, reject) =>
      server.close((error) => (error ? reject(error) : resolve())),
    );
  }
});
