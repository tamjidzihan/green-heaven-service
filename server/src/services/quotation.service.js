const path = require("path");
const fs = require("fs");
const { sequelize, Quotation, QuotationActivity, Attachment } = require("../models");
const env = require("../config/env");
const generateQuotationReference = require("../utils/generateReference");
const AppError = require("../utils/AppError");

async function createQuotation(payload, files = []) {
  return sequelize.transaction(async (transaction) => {
    const quotation = await Quotation.create(
      {
        ...payload,
        referenceNumber: generateQuotationReference(),
        status: "pending",
      },
      { transaction },
    );

    await QuotationActivity.create(
      {
        quotationId: quotation.id,
        adminId: null,
        activityType: "created",
        description: "Quotation request submitted.",
        previousValue: null,
        newValue: "pending",
      },
      { transaction },
    );

    for (const file of files) {
      await Attachment.create(
        {
          quotationId: quotation.id,
          originalName: path.basename(file.originalname).slice(0, 255),
          storedName: file.filename,
          filePath: path.resolve(file.path),
          mimeType: file.mimetype,
          fileSize: file.size,
        },
        { transaction },
      );
    }

    return quotation;
  });
}

async function findPublicByReference(reference, email) {
  const quotation = await Quotation.findOne({
    where: { referenceNumber: reference },
  });
  if (!quotation || !email || quotation.email !== email.trim().toLowerCase()) {
    throw new AppError("Quotation was not found.", 404, "QUOTATION_NOT_FOUND");
  }
  return {
    referenceNumber: quotation.referenceNumber,
    customerName: quotation.customerName,
    serviceCategory: quotation.serviceCategory,
    subject: quotation.subject,
    status: quotation.status,
    createdAt: quotation.createdAt,
  };
}

function removeFiles(files = []) {
  for (const file of files) {
    fs.unlink(file.path, () => {});
  }
}

module.exports = { createQuotation, findPublicByReference, removeFiles };
