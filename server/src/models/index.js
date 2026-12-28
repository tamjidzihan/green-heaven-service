const sequelize = require("../config/database");
const defineAdmin = require("./Admin");
const defineQuotation = require("./Quotation");
const defineQuotationActivity = require("./QuotationActivity");
const defineAttachment = require("./Attachment");

const Admin = defineAdmin(sequelize);
const Quotation = defineQuotation(sequelize);
const QuotationActivity = defineQuotationActivity(sequelize);
const Attachment = defineAttachment(sequelize);

Admin.hasMany(QuotationActivity, { foreignKey: "adminId", as: "activities" });
QuotationActivity.belongsTo(Admin, { foreignKey: "adminId", as: "admin" });

Quotation.hasMany(QuotationActivity, {
  foreignKey: "quotationId",
  as: "activities",
  onDelete: "CASCADE",
});
QuotationActivity.belongsTo(Quotation, { foreignKey: "quotationId", as: "quotation" });

Quotation.hasMany(Attachment, {
  foreignKey: "quotationId",
  as: "attachments",
  onDelete: "CASCADE",
});
Attachment.belongsTo(Quotation, { foreignKey: "quotationId", as: "quotation" });

module.exports = {
  sequelize,
  Admin,
  Quotation,
  QuotationActivity,
  Attachment,
};
