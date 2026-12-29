const app = require("./app");
const env = require("./config/env");
const sequelize = require("./config/database");
const logger = require("./utils/logger");

let httpServer = null;

process.on("unhandledRejection", (reason) => {
  logger.error(
    "Unhandled promise rejection",
    { error: reason instanceof Error ? reason : String(reason) },
    { sync: true },
  );
});

process.on("uncaughtException", (error) => {
  logger.error("Uncaught exception — shutting down", { error }, { sync: true });
  if (httpServer) {
    httpServer.close(() => process.exit(1));
    setTimeout(() => process.exit(1), 5000).unref();
  } else {
    process.exit(1);
  }
});

function handleShutdown(signal) {
  logger.info(`Received ${signal} — closing server gracefully`, undefined, { sync: true });
  if (!httpServer) {
    process.exit(0);
    return;
  }
  httpServer.close(async () => {
    try {
      await sequelize.close();
      logger.info("Database connection closed", undefined, { sync: true });
    } catch (error) {
      logger.error("Error closing database connection", { error }, { sync: true });
    }
    process.exit(0);
  });
  setTimeout(() => {
    logger.warn("Forced shutdown after timeout", undefined, { sync: true });
    process.exit(1);
  }, 10000).unref();
}

process.on("SIGTERM", () => handleShutdown("SIGTERM"));
process.on("SIGINT", () => handleShutdown("SIGINT"));

async function start() {
  try {
    await sequelize.authenticate();
    logger.info("Database connection established", {
      host: env.db.host,
      port: env.db.port,
      database: env.db.name,
    });
    httpServer = app.listen(env.port, () => {
      logger.info(`Server listening on port ${env.port}`, {
        nodeEnv: env.nodeEnv,
        logDir: logger.logDir,
        logLevel: logger.level,
        corsOrigins: env.corsOrigins,
      });
    });
  } catch (error) {
    logger.error("Unable to start the server", { error }, { sync: true });
    process.exitCode = 1;
  }
}

start();
