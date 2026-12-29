const { failure } = require("../utils/response");
const logger = require("../utils/logger");

function notFound(req, res) {
  return failure(res, {
    statusCode: 404,
    code: "ROUTE_NOT_FOUND",
    message: `Route ${req.method} ${req.originalUrl} was not found.`,
  });
}

function errorHandler(error, req, res, next) {
  if (res.headersSent) return next(error);

  const requestMeta = {
    requestId: req.id,
    method: req.method,
    url: req.originalUrl,
    ip: req.ip,
    adminId: req.admin?.id,
  };

  if (error.name === "SequelizeValidationError" || error.name === "SequelizeUniqueConstraintError") {
    logger.warn("Database validation error", {
      ...requestMeta,
      code: "VALIDATION_ERROR",
      error: error.message,
    });
    return failure(res, {
      statusCode: 422,
      code: "VALIDATION_ERROR",
      message: "The submitted data is invalid.",
      details: error.errors?.map((item) => ({
        field: item.path,
        message: item.message,
      })),
    });
  }

  if (error.code === "LIMIT_FILE_SIZE") {
    logger.warn("Upload exceeded file size limit", requestMeta);
    return failure(res, {
      statusCode: 413,
      code: "FILE_TOO_LARGE",
      message: "One or more uploaded files exceed the allowed size.",
    });
  }

  if (error.code === "LIMIT_UNEXPECTED_FILE") {
    logger.warn("Upload contained unexpected file field or count", requestMeta);
    return failure(res, {
      statusCode: 400,
      code: "INVALID_FILE_FIELD",
      message: "An unexpected file field or too many files were submitted.",
    });
  }

  const statusCode = error.statusCode || 500;
  if (statusCode >= 500) {
    logger.error("Unhandled server error", {
      ...requestMeta,
      statusCode,
      code: error.code || "INTERNAL_ERROR",
      error,
    });
  } else if (statusCode === 403 || statusCode === 429) {
    logger.warn("Request blocked", {
      ...requestMeta,
      statusCode,
      code: error.code,
      reason: error.message,
    });
  }

  return failure(res, {
    statusCode,
    code: error.code || "INTERNAL_ERROR",
    message:
      statusCode >= 500
        ? "An unexpected error occurred."
        : error.message,
    details: error.details,
  });
}

module.exports = { notFound, errorHandler };
