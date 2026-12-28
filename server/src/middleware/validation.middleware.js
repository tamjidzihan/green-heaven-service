const fs = require("fs");
const { validationResult } = require("express-validator");
const AppError = require("../utils/AppError");

function validateRequest(req, res, next) {
  const result = validationResult(req);
  if (result.isEmpty()) return next();

  for (const file of req.files || []) {
    fs.unlink(file.path, () => {});
  }

  const details = result.array().map((item) => ({
    field: item.path,
    message: item.msg,
  }));
  return next(
    new AppError("The submitted data is invalid.", 422, "VALIDATION_ERROR", details),
  );
}

module.exports = validateRequest;
