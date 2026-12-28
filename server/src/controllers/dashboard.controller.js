const { Op } = require("sequelize");
const {
  sequelize,
  Quotation,
  QuotationActivity,
  Admin,
  Attachment,
} = require("../models");
const { success } = require("../utils/response");
const statuses = require("../models/Quotation").statuses;

async function overview(req, res, next) {
  try {
    const counts = {};
    counts.total = await Quotation.count();
    for (const status of statuses) {
      counts[status] = await Quotation.count({ where: { status } });
    }

    const [recent, categoryRows, statusRows, latestActivities, monthlyRows] =
      await Promise.all([
        Quotation.findAll({
          limit: 8,
          order: [["createdAt", "DESC"]],
          include: [{ model: Attachment, as: "attachments", attributes: ["id"] }],
        }),
        Quotation.findAll({
          attributes: [
            "serviceCategory",
            [sequelize.fn("COUNT", sequelize.col("id")), "count"],
          ],
          group: ["serviceCategory"],
          order: [[sequelize.literal("count"), "DESC"]],
          raw: true,
        }),
        Quotation.findAll({
          attributes: ["status", [sequelize.fn("COUNT", sequelize.col("id")), "count"]],
          group: ["status"],
          raw: true,
        }),
        QuotationActivity.findAll({
          limit: 10,
          order: [["createdAt", "DESC"]],
          include: [
            { model: Admin, as: "admin", attributes: ["id", "name", "email"] },
            { model: Quotation, as: "quotation", attributes: ["id", "referenceNumber", "customerName"] },
          ],
        }),
        sequelize.query(
          `SELECT DATE_FORMAT(created_at, '%Y-%m') AS month, COUNT(*) AS count
           FROM quotations
           WHERE created_at >= DATE_SUB(CURDATE(), INTERVAL 12 MONTH)
           GROUP BY DATE_FORMAT(created_at, '%Y-%m')
           ORDER BY month ASC`,
          { type: sequelize.QueryTypes.SELECT },
        ),
      ]);

    return success(res, {
      counts,
      recent,
      categoryStatistics: categoryRows,
      statusStatistics: statusRows,
      latestActivities,
      monthlyTrend: monthlyRows,
    });
  } catch (error) {
    return next(error);
  }
}

async function statistics(req, res, next) {
  try {
    const counts = { total: await Quotation.count() };
    for (const status of statuses) {
      counts[status] = await Quotation.count({ where: { status } });
    }
    return success(res, counts);
  } catch (error) {
    return next(error);
  }
}

async function recent(req, res, next) {
  try {
    const limit = Math.min(Math.max(Number(req.query.limit || 8), 1), 50);
    const rows = await Quotation.findAll({ limit, order: [["createdAt", "DESC"]] });
    return success(res, rows);
  } catch (error) {
    return next(error);
  }
}

async function categoryStatistics(req, res, next) {
  try {
    const rows = await Quotation.findAll({
      attributes: ["serviceCategory", [sequelize.fn("COUNT", sequelize.col("id")), "count"]],
      group: ["serviceCategory"],
      order: [[sequelize.literal("count"), "DESC"]],
      raw: true,
    });
    return success(res, rows);
  } catch (error) {
    return next(error);
  }
}

module.exports = { overview, statistics, recent, categoryStatistics };
