const { DataTypes, Model } = require("sequelize");

const QUOTATION_STATUSES = [
  "pending",
  "under_review",
  "contacted",
  "quotation_sent",
  "approved",
  "rejected",
  "completed",
];

class Quotation extends Model {}

module.exports = (sequelize) => {
  Quotation.init(
    {
      id: { type: DataTypes.BIGINT.UNSIGNED, autoIncrement: true, primaryKey: true },
      referenceNumber: {
        type: DataTypes.STRING(40),
        allowNull: false,
        unique: true,
        field: "reference_number",
      },
      customerName: { type: DataTypes.STRING(120), allowNull: false, field: "customer_name" },
      companyName: { type: DataTypes.STRING(160), allowNull: true, field: "company_name" },
      email: { type: DataTypes.STRING(190), allowNull: true, validate: { isEmail: true } },
      phone: { type: DataTypes.STRING(40), allowNull: true },
      serviceCategory: {
        type: DataTypes.STRING(160),
        allowNull: false,
        field: "service_category",
      },
      serviceLocation: {
        type: DataTypes.STRING(255),
        allowNull: false,
        field: "service_location",
      },
      subject: { type: DataTypes.STRING(180), allowNull: false },
      message: { type: DataTypes.TEXT, allowNull: false },
      status: {
        type: DataTypes.ENUM(...QUOTATION_STATUSES),
        allowNull: false,
        defaultValue: "pending",
      },
    },
    {
      sequelize,
      modelName: "Quotation",
      tableName: "quotations",
      underscored: true,
      timestamps: true,
      indexes: [
        { fields: ["status"] },
        { fields: ["service_category"] },
        { fields: ["customer_name"] },
        { fields: ["email"] },
        { fields: ["phone"] },
        { fields: ["created_at"] },
      ],
    },
  );

  Quotation.statuses = QUOTATION_STATUSES;
  return Quotation;
};

module.exports.statuses = QUOTATION_STATUSES;
