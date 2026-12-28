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

const app = express();

app.disable("x-powered-by");
app.set("trust proxy", 1);
app.use(helmet({ crossOriginResourcePolicy: { policy: "cross-origin" } }));
app.use(cors(corsOptions));
app.use(compression());
app.use(cookieParser());
app.use(express.json({ limit: "1mb" }));
app.use(express.urlencoded({ extended: false, limit: "1mb" }));
if (env.nodeEnv !== "test") {
  app.use(morgan(env.nodeEnv === "production" ? "combined" : "dev"));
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
