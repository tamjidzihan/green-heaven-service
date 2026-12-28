const express = require("express");
const { body, param } = require("express-validator");
const { requireAuth } = require("../middleware/auth.middleware");
const validateRequest = require("../middleware/validation.middleware");
const controller = require("../controllers/admin.quotations.controller");

const router = express.Router();
router.use(requireAuth);

router.get("/", controller.list);
router.get("/:id", param("id").isInt({ min: 1 }), validateRequest, controller.details);
router.patch(
  "/:id/status",
  param("id").isInt({ min: 1 }),
  body("status").trim().notEmpty().withMessage("Status is required."),
  validateRequest,
  controller.updateStatus,
);
router.post(
  "/:id/notes",
  param("id").isInt({ min: 1 }),
  body("note").trim().notEmpty().withMessage("Note is required."),
  validateRequest,
  controller.addNote,
);
router.get(
  "/:id/activity",
  param("id").isInt({ min: 1 }),
  validateRequest,
  controller.activity,
);
router.get(
  "/:id/attachments/:attachmentId",
  param("id").isInt({ min: 1 }),
  param("attachmentId").isInt({ min: 1 }),
  validateRequest,
  controller.downloadAttachment,
);
router.delete(
  "/:id",
  param("id").isInt({ min: 1 }),
  validateRequest,
  controller.remove,
);

module.exports = router;
