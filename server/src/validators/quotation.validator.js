const { body, param, query } = require("express-validator");
const serviceCategories = require("../config/serviceCategories");

const publicQuotationValidation = [
  body("customerName")
    .trim()
    .notEmpty().withMessage("Full name is required.")
    .bail()
    .isLength({ min: 2, max: 120 }).withMessage("Full name must be between 2 and 120 characters."),
  body("companyName").optional({ checkFalsy: true }).trim().isLength({ max: 160 }).withMessage("Organization name is too long."),
  body("email").optional({ checkFalsy: true }).trim().normalizeEmail().isEmail().withMessage("Enter a valid email address."),
  body("phone").optional({ checkFalsy: true }).trim().isLength({ min: 6, max: 40 }).withMessage("Enter a valid phone number."),
  body("serviceCategory")
    .trim()
    .notEmpty().withMessage("Service category is required.")
    .bail()
    .isIn(serviceCategories).withMessage("Choose a valid service category."),
  body("serviceLocation").trim().notEmpty().withMessage("Service location is required.")
    .bail()
    .isLength({ max: 255 }).withMessage("Service location is too long."),
  body("subject").optional({ checkFalsy: true }).trim().isLength({ max: 180 }).withMessage("Subject is too long."),
  body("message").trim().notEmpty().withMessage("Requirements are required.")
    .bail()
    .isLength({ min: 10, max: 5000 }).withMessage("Requirements must be between 10 and 5000 characters."),
  body().custom((value) => {
    if (!String(value.email || "").trim() && !String(value.phone || "").trim()) {
      throw new Error("Provide either an email address or phone number.");
    }
    return true;
  }),
];

const publicReferenceValidation = [
  param("reference").trim().matches(/^GHS-\d{8}-[A-F0-9]{8}$/).withMessage("Invalid quotation reference."),
  query("email").trim().isEmail().withMessage("A valid email address is required."),
];

module.exports = { publicQuotationValidation, publicReferenceValidation };
