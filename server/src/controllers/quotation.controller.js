const quotationService = require("../services/quotation.service");
const { sendQuotationEmails } = require("../services/email.service");
const { success } = require("../utils/response");

async function create(req, res, next) {
  try {
    const serviceCategory = String(req.body.serviceCategory || "").trim();
    const payload = {
      customerName: String(req.body.customerName || "").trim(),
      companyName: String(req.body.companyName || "").trim() || null,
      email: String(req.body.email || "").trim().toLowerCase() || null,
      phone: String(req.body.phone || "").trim() || null,
      serviceCategory,
      serviceLocation: String(req.body.serviceLocation || "").trim(),
      subject: String(req.body.subject || "").trim() || `Quotation request: ${serviceCategory}`,
      message: String(req.body.message || "").trim(),
    };

    const quotation = await quotationService.createQuotation(payload, req.files);
    await sendQuotationEmails(quotation);

    return success(
      res,
      {
        referenceNumber: quotation.referenceNumber,
        status: quotation.status,
        createdAt: quotation.createdAt,
      },
      201,
    );
  } catch (error) {
    quotationService.removeFiles(req.files);
    return next(error);
  }
}

async function findByReference(req, res, next) {
  try {
    const quotation = await quotationService.findPublicByReference(
      req.params.reference,
      req.query.email,
    );
    return success(res, quotation);
  } catch (error) {
    return next(error);
  }
}

module.exports = { create, findByReference };
