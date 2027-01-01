const fs = require("fs");
const path = require("path");

const LEVELS = {
  debug: 10,
  info: 20,
  warn: 30,
  error: 40,
};

const SENSITIVE_KEY_PATTERN =
  /pass(word)?|secret|token|authorization|cookie|smtp[_-]?pass/i;

function getDateStamp(date = new Date()) {
  return date.toISOString().slice(0, 10);
}

function sanitize(value, seen = new WeakSet()) {
  if (value === null || value === undefined) return value;
  if (value instanceof Error) {
    return {
      name: value.name,
      message: value.message,
      code: value.code,
      statusCode: value.statusCode,
      stack: value.stack,
    };
  }
  if (typeof value !== "object") return value;
  if (seen.has(value)) return "[Circular]";
  seen.add(value);

  if (Array.isArray(value)) {
    return value.map((item) => sanitize(item, seen));
  }

  const output = {};
  for (const [key, entry] of Object.entries(value)) {
    if (SENSITIVE_KEY_PATTERN.test(key)) {
      output[key] = "[REDACTED]";
    } else {
      output[key] = sanitize(entry, seen);
    }
  }
  return output;
}

function formatLine({ timestamp, level, message, meta, format }) {
  const cleanMeta = meta && Object.keys(meta).length > 0 ? sanitize(meta) : undefined;

  if (format === "json") {
    return JSON.stringify({
      timestamp,
      level,
      message,
      ...(cleanMeta ? { meta: cleanMeta } : {}),
    });
  }

  const levelTag = level.toUpperCase().padEnd(5, " ");
  let line = `[${timestamp}] [${levelTag}] ${message}`;
  if (cleanMeta) {
    const stack =
      cleanMeta.error && typeof cleanMeta.error === "object"
        ? cleanMeta.error.stack
        : cleanMeta.stack;
    const inlineMeta = { ...cleanMeta };
    if (inlineMeta.error && typeof inlineMeta.error === "object" && inlineMeta.error.stack) {
      inlineMeta.error = { ...inlineMeta.error };
      delete inlineMeta.error.stack;
    }
    if (inlineMeta.stack) {
      delete inlineMeta.stack;
    }
    if (Object.keys(inlineMeta).length > 0) {
      line += ` ${JSON.stringify(inlineMeta)}`;
    }
    if (stack) {
      line += `\n${stack}`;
    }
  }
  return line;
}

function createLogger(options = {}) {
  const nodeEnv = options.nodeEnv ?? process.env.NODE_ENV ?? "development";
  const levelName = String(
    options.level ?? process.env.LOG_LEVEL ?? (nodeEnv === "production" ? "info" : "debug"),
  ).toLowerCase();
  const minLevel = LEVELS[levelName] ?? LEVELS.info;
  const format =
    String(options.format ?? process.env.LOG_FORMAT ?? "text").toLowerCase() === "json"
      ? "json"
      : "text";
  const logDir = path.resolve(
    options.cwd ?? process.cwd(),
    options.dir ?? process.env.LOG_DIR ?? "logs",
  );
  const toFile =
    options.toFile !== undefined
      ? Boolean(options.toFile)
      : process.env.LOG_TO_FILE === "true"
        ? true
        : process.env.LOG_TO_FILE === "false"
          ? false
          : nodeEnv !== "test";
  const retentionDays = Math.max(
    1,
    Number(options.retentionDays ?? process.env.LOG_RETENTION_DAYS ?? 14) || 14,
  );
  const silentConsole = Boolean(options.silentConsole ?? nodeEnv === "test");

  let lastCleanupDate = "";

  function ensureLogDir() {
    if (!fs.existsSync(logDir)) {
      fs.mkdirSync(logDir, { recursive: true });
    }
  }

  function pruneOldLogs(todayStamp) {
    if (!toFile || lastCleanupDate === todayStamp) return;
    lastCleanupDate = todayStamp;

    try {
      ensureLogDir();
      const cutoffMs = Date.now() - retentionDays * 24 * 60 * 60 * 1000;
      const entries = fs.readdirSync(logDir);
      for (const name of entries) {
        const match = /^(?:app|error)-(\d{4}-\d{2}-\d{2})\.log$/.exec(name);
        if (!match) continue;
        const fileTime = Date.parse(`${match[1]}T00:00:00.000Z`);
        if (!Number.isNaN(fileTime) && fileTime < cutoffMs) {
          fs.unlink(path.join(logDir, name), () => {});
        }
      }
    } catch {
      // Never crash the app because log cleanup failed.
    }
  }

  function appendToFile(fileName, line, sync = false) {
    try {
      ensureLogDir();
      const filePath = path.join(logDir, fileName);
      if (sync) {
        fs.appendFileSync(filePath, `${line}\n`, "utf8");
      } else {
        fs.appendFile(filePath, `${line}\n`, "utf8", () => {});
      }
    } catch (fsError) {
      if (!silentConsole) {
        process.stderr.write(`[logger] Failed to write ${fileName}: ${fsError.message}\n`);
      }
    }
  }

  function write(level, message, meta, { sync = false, consoleMeta = true } = {}) {
    const severity = LEVELS[level] ?? LEVELS.info;
    if (severity < minLevel) return;

    const now = new Date();
    const timestamp = now.toISOString();
    const dateStamp = getDateStamp(now);
    const fileLine = formatLine({
      timestamp,
      level,
      message: String(message ?? ""),
      meta,
      format,
    });

    if (!silentConsole) {
      const consoleLine = consoleMeta
        ? fileLine
        : formatLine({
            timestamp,
            level,
            message: String(message ?? ""),
            meta: undefined,
            format,
          });
      const stream = severity >= LEVELS.error ? process.stderr : process.stdout;
      stream.write(`${consoleLine}\n`);
    }

    if (toFile) {
      pruneOldLogs(dateStamp);
      appendToFile(`app-${dateStamp}.log`, fileLine, sync);
      if (severity >= LEVELS.error) {
        appendToFile(`error-${dateStamp}.log`, fileLine, sync);
      }
    }
  }

  return {
    logDir,
    level: levelName,
    format,
    toFile,
    retentionDays,
    debug: (message, meta, opts) => write("debug", message, meta, opts),
    info: (message, meta, opts) => write("info", message, meta, opts),
    warn: (message, meta, opts) => write("warn", message, meta, opts),
    error: (message, meta, opts) => write("error", message, meta, opts),
    http: (statusCode, message, meta, opts = {}) => {
      const mergedOpts = {
        consoleMeta: format === "json" || nodeEnv === "production",
        ...opts,
      };
      if (statusCode >= 500) {
        write("error", message, meta, mergedOpts);
      } else if (statusCode >= 400) {
        write("warn", message, meta, mergedOpts);
      } else {
        write("info", message, meta, mergedOpts);
      }
    },
    sanitize,
  };
}

const logger = createLogger();

module.exports = logger;
module.exports.createLogger = createLogger;
