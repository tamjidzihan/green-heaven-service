const { body } = require("express-validator");

const loginValidation = [
  body("email").trim().normalizeEmail().isEmail().withMessage("Enter a valid email address."),
  body("password").notEmpty().withMessage("Password is required."),
];

module.exports = { loginValidation };
