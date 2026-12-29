const path = require("path");
const fs = require("fs");
const { Op } = require("sequelize");
const {
  sequelize,
  Quotation,
  QuotationActivity,
  Attachment,
  Admin,
} = require("../models");
const AppError = require("../utils/AppError");
const { success } = require("../utils/response");
const env = require("../config/env");
const logger = require("../utils/logger");
const statuses = require("../models/Quotation").statuses;

async function list(req, res, next) {
  try {
    const page = Math.max(Number(req.query.page || 1), 1);
    const limit = Math.min(Math.max(Number(req.query.limit || 20), 1), 100);
    const offset = (page - 1) * limit;
    const where = {};

    const search = String(req.query.search || "").trim();
    if (search) {
      where[Op.or] = [
        { customerName: { [Op.like]: `%${search}%` } },
        { companyName: { [Op.like]: `%${search}%` } },
        { email: { [Op.like]: `%${search}%` } },
        { phone: { [Op.like]: `%${search}%` } },
        { referenceNumber: { [Op.like]: `%${search}%` } },
      ];
    }
    if (req.query.status && statuses.includes(req.query.status)) {
      where.status = req.query.status;
    }
    if (req.query.serviceCategory) {
      where.serviceCategory = req.query.serviceCategory;
    }
    if (req.query.dateFrom || req.query.dateTo) {
      where.createdAt = {};
      if (req.query.dateFrom) where.createdAt[Op.gte] = new Date(req.query.dateFrom);
      if (req.query.dateTo) {
        const dateTo = new Date(req.query.dateTo);
        dateTo.setHours(23, 59, 59, 999);
        where.createdAt[Op.lte] = dateTo;
      }
    }

    const sort = req.query.sort === "oldest" ? "ASC" : "DESC";
    const result = await Quotation.findAndCountAll({
      where,
      include: [{ model: Attachment, as: "attachments", attributes: ["id"] }],
      order: [["createdAt", sort]],
      limit,
      offset,
      distinct: true,
    });

    return success(
      res,
      result.rows,
      200,
      {
        page,
        limit,
        total: result.count,
        totalPages: Math.ceil(result.count / limit),
      },
    );
  } catch (error) {
    return next(error);
  }
}

async function details(req, res, next) {
  try {
    const quotation = await Quotation.findByPk(req.params.id, {
      include: [
        {
          model: Attachment,
          as: "attachments",
          attributes: ["id", "originalName", "mimeType", "fileSize", "createdAt"],
        },
        {
          model: QuotationActivity,
          as: "activities",
          include: [{ model: Admin, as: "admin", attributes: ["id", "name", "email"] }],
          order: [["createdAt", "DESC"]],
        },
      ],
    });
    if (!quotation) {
      throw new AppError("Quotation was not found.", 404, "QUOTATION_NOT_FOUND");
    }
    return success(res, quotation);
  } catch (error) {
    return next(error);
  }
}

async function updateStatus(req, res, next) {
  const transaction = await sequelize.transaction();
  try {
    const quotation = await Quotation.findByPk(req.params.id, { transaction });
    if (!quotation) throw new AppError("Quotation was not found.", 404, "QUOTATION_NOT_FOUND");
    if (!statuses.includes(req.body.status)) {
      throw new AppError("Invalid quotation status.", 422, "INVALID_STATUS");
    }

    const previousStatus = quotation.status;
    if (previousStatus === req.body.status) {
      await transaction.rollback();
      return success(res, { quotation });
    }

    quotation.status = req.body.status;
    await quotation.save({ transaction });
    await QuotationActivity.create(
      {
        quotationId: quotation.id,
        adminId: req.admin.id,
        activityType: "status_changed",
        description: `Status changed from ${previousStatus} to ${req.body.status}.`,
        previousValue: previousStatus,
        newValue: req.body.status,
      },
      { transaction },
    );
    await transaction.commit();
    return success(res, quotation);
  } catch (error) {
    await transaction.rollback();
    return next(error);
  }
}

async function addNote(req, res, next) {
  const transaction = await sequelize.transaction();
  try {
    const quotation = await Quotation.findByPk(req.params.id, { transaction });
    if (!quotation) throw new AppError("Quotation was not found.", 404, "QUOTATION_NOT_FOUND");
    const note = String(req.body.note || "").trim();
    if (note.length < 1 || note.length > 5000) {
      throw new AppError("Note must be between 1 and 5000 characters.", 422, "VALIDATION_ERROR");
    }
    await QuotationActivity.create(
      {
        quotationId: quotation.id,
        adminId: req.admin.id,
        activityType: "note_added",
        description: note,
        previousValue: null,
        newValue: null,
      },
      { transaction },
    );
    await transaction.commit();
    return success(res, { added: true }, 201);
  } catch (error) {
    await transaction.rollback();
    return next(error);
  }
}

async function activity(req, res, next) {
  try {
    const quotation = await Quotation.findByPk(req.params.id);
    if (!quotation) throw new AppError("Quotation was not found.", 404, "QUOTATION_NOT_FOUND");
    const rows = await QuotationActivity.findAll({
      where: { quotationId: quotation.id },
      include: [{ model: Admin, as: "admin", attributes: ["id", "name", "email"] }],
      order: [["createdAt", "DESC"]],
    });
    return success(res, rows);
  } catch (error) {
    return next(error);
  }
}

async function downloadAttachment(req, res, next) {
  try {
    const attachment = await Attachment.findOne({
      where: { id: req.params.attachmentId, quotationId: req.params.id },
    });
    if (!attachment) throw new AppError("Attachment was not found.", 404, "ATTACHMENT_NOT_FOUND");

    const root = path.resolve(process.cwd(), env.uploadDir);
    const absolutePath = path.resolve(attachment.filePath);
    if (!absolutePath.startsWith(`${root}${path.sep}`) || !fs.existsSync(absolutePath)) {
      throw new AppError("Attachment is unavailable.", 404, "ATTACHMENT_UNAVAILABLE");
    }
    return res.download(absolutePath, attachment.originalName);
  } catch (error) {
    return next(error);
  }
}

async function remove(req, res, next) {
  const transaction = await sequelize.transaction();
  try {
    const quotation = await Quotation.findByPk(req.params.id, {
      include: [
        {
          model: Attachment,
          as: "attachments",
          attributes: ["id", "filePath"],
        },
      ],
      transaction,
    });
    if (!quotation) {
      throw new AppError("Quotation was not found.", 404, "QUOTATION_NOT_FOUND");
    }

    const root = path.resolve(process.cwd(), env.uploadDir);
    const attachmentPaths = (quotation.attachments || [])
      .map((item) => path.resolve(item.filePath))
      .filter((absPath) => absPath.startsWith(`${root}${path.sep}`));

    const deletedMeta = {
      id: quotation.id,
      referenceNumber: quotation.referenceNumber,
    };

    await QuotationActivity.destroy({
      where: { quotationId: quotation.id },
      transaction,
    });
    await Attachment.destroy({
      where: { quotationId: quotation.id },
      transaction,
    });
    await quotation.destroy({ transaction });
    await transaction.commit();

    // Remove attachment files from disk after the DB delete succeeds.
    await Promise.all(
      attachmentPaths.map((absPath) =>
        fs.promises.unlink(absPath).catch((err) => {
          if (err && err.code !== "ENOENT") {
            logger.error("Failed to delete attachment file", {
              path: absPath,
              quotationId: deletedMeta.id,
              error: err,
            });
          }
        }),
      ),
    );

    return success(res, { deleted: true, ...deletedMeta });
  } catch (error) {
    if (!transaction.finished) {
      await transaction.rollback();
    }
    return next(error);
  }
}

module.exports = {
  list,
  details,
  updateStatus,
  addNote,
  activity,
  downloadAttachment,
  remove,
};
