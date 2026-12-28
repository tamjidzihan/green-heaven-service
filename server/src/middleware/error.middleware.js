const { failure } = require("../utils/response");

function notFound(req, res) {
  return failure(res, {
    statusCode: 404,
    code: "ROUTE_NOT_FOUND",
    message: `Route ${req.method} ${req.originalUrl} was not found.`,
  });
}

function errorHandler(error, req, res, next) {
  if (res.headersSent) return next(error);

  if (error.name === "SequelizeValidationError" || error.name === "SequelizeUniqueConstraintError") {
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
    return failure(res, {
      statusCode: 413,
      code: "FILE_TOO_LARGE",
      message: "One or more uploaded files exceed the allowed size.",
    });
  }

  if (error.code === "LIMIT_UNEXPECTED_FILE") {
    return failure(res, {
      statusCode: 400,
      code: "INVALID_FILE_FIELD",
      message: "An unexpected file field or too many files were submitted.",
    });
  }

  const statusCode = error.statusCode || 500;
  if (statusCode >= 500) {
    console.error("[server-error]", error);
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
