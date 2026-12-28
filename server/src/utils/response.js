function success(res, data, statusCode = 200, meta) {
  const body = {
    success: true,
    data,
  };
  if (meta) body.meta = meta;
  return res.status(statusCode).json(body);
}

function failure(res, error) {
  const body = {
    success: false,
    error: {
      code: error.code || "INTERNAL_ERROR",
      message: error.message || "An unexpected error occurred.",
    },
  };
  if (error.details) body.error.details = error.details;
  return res.status(error.statusCode || 500).json(body);
}

module.exports = { success, failure };
