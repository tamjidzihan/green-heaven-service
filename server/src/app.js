const crypto = require("crypto");
const express = require("express");
const helmet = require("helmet");
const cors = require("cors");
const cookieParser = require("cookie-parser");
const compression = require("compression");
const morgan = require("morgan");
const env = require("./config/env");
const corsOptions = require("./config/cors");
const authRoutes = require("./routes/auth.routes");
const quotationRoutes = require("./routes/quotation.routes");
const adminQuotationRoutes = require("./routes/admin.quotations.routes");
const dashboardRoutes = require("./routes/dashboard.routes");
const { notFound, errorHandler } = require("./middleware/error.middleware");
const logger = require("./utils/logger");

const app = express();

app.disable("x-powered-by");
app.set("trust proxy", 1);

app.use((req, res, next) => {
  const incomingId = req.get("x-request-id");
  req.id =
    incomingId && /^[a-zA-Z0-9._-]{1,64}$/.test(incomingId)
      ? incomingId
      : crypto.randomUUID();
  res.setHeader("X-Request-Id", req.id);
  next();
});

app.use(helmet({ crossOriginResourcePolicy: { policy: "cross-origin" } }));
app.use(cors(corsOptions));
app.use(compression());
app.use(cookieParser());
app.use(express.json({ limit: "1mb" }));
app.use(express.urlencoded({ extended: false, limit: "1mb" }));

if (env.nodeEnv !== "test") {
  app.use(
    morgan((tokens, req, res) => {
      const status = Number(tokens.status(req, res) || 0);
      const url = tokens.url(req, res) || req.originalUrl;
      if (!env.log.logHealth && url.startsWith("/api/health") && status < 400) {
        return null;
      }
      const method = tokens.method(req, res) || req.method;
      const responseTime = tokens["response-time"](req, res);
      logger.http(status, `${method} ${url} ${status}`, {
        requestId: req.id,
        responseTimeMs: responseTime ? Number(responseTime) : undefined,
        ip: req.ip,
        contentLength: tokens.res(req, res, "content-length") || undefined,
        userAgent: req.get("user-agent") || undefined,
      });
      return null;
    }),
  );
}

app.get("/api/health", (req, res) => {
  res.status(200).json({
    success: true,
    data: { status: "ok", timestamp: new Date().toISOString() },
  });
});

app.use("/api/v1/auth", authRoutes);
app.use("/api/v1/quotations", quotationRoutes);
app.use("/api/v1/admin/quotations", adminQuotationRoutes);
app.use("/api/v1/admin/dashboard", dashboardRoutes);

app.use(notFound);
app.use(errorHandler);

module.exports = app;
