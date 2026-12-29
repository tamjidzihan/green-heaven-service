require("dotenv").config();

const requiredInProduction = [
  "JWT_ACCESS_SECRET",
  "JWT_REFRESH_SECRET",
  "DB_HOST",
  "DB_NAME",
  "DB_USER",
];

if (process.env.NODE_ENV === "production") {
  for (const key of requiredInProduction) {
    if (!process.env[key]) {
      throw new Error(`Missing required environment variable: ${key}`);
    }
  }
}

const corsOrigins = (process.env.CORS_ORIGIN || "http://localhost:5173")
  .split(",")
  .map((origin) => origin.trim())
  .filter(Boolean);

module.exports = {
  nodeEnv: process.env.NODE_ENV || "development",
  port: Number(process.env.PORT || 5000),
  db: {
    host: process.env.DB_HOST || "localhost",
    port: Number(process.env.DB_PORT || 3306),
    name: process.env.DB_NAME || "green_heaven_db",
    user: process.env.DB_USER || "root",
    password: process.env.DB_PASSWORD || "",
  },
  corsOrigins,
  jwt: {
    accessSecret: process.env.JWT_ACCESS_SECRET || "development-access-secret-change-me",
    refreshSecret: process.env.JWT_REFRESH_SECRET || "development-refresh-secret-change-me",
    accessTtl: process.env.ACCESS_TOKEN_TTL || "15m",
    refreshTtl: process.env.REFRESH_TOKEN_TTL || "7d",
  },
  cookie: {
    domain: process.env.COOKIE_DOMAIN || undefined,
    secure: process.env.COOKIE_SECURE === "true",
  },
  smtp: {
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT || 587),
    secure: process.env.SMTP_SECURE === "true",
    user: process.env.SMTP_USER,
    password: process.env.SMTP_PASSWORD,
  },
  mailFrom: process.env.MAIL_FROM || "Green Heaven Service <no-reply@greenheavenserviceltd.com>",
  adminNotificationEmail: process.env.ADMIN_NOTIFICATION_EMAIL,
  adminDashboardUrl: process.env.ADMIN_DASHBOARD_URL || "",
  uploadDir: process.env.UPLOAD_DIR || "uploads",
  maxUploadSizeMb: Number(process.env.MAX_UPLOAD_SIZE_MB || 5),
  maxUploadFiles: Number(process.env.MAX_UPLOAD_FILES || 5),
  log: {
    dir: process.env.LOG_DIR || "logs",
    level: process.env.LOG_LEVEL || (process.env.NODE_ENV === "production" ? "info" : "debug"),
    format: process.env.LOG_FORMAT || "text",
    retentionDays: Math.max(1, Number(process.env.LOG_RETENTION_DAYS || 14) || 14),
    logHealth: process.env.LOG_HEALTH === "true",
  },
};
