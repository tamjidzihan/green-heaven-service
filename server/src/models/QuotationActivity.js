const { DataTypes, Model } = require("sequelize");

class QuotationActivity extends Model {}

module.exports = (sequelize) => {
  QuotationActivity.init(
    {
      id: { type: DataTypes.BIGINT.UNSIGNED, autoIncrement: true, primaryKey: true },
      quotationId: { type: DataTypes.BIGINT.UNSIGNED, allowNull: false, field: "quotation_id" },
      adminId: { type: DataTypes.BIGINT.UNSIGNED, allowNull: true, field: "admin_id" },
      activityType: {
        type: DataTypes.ENUM("created", "status_changed", "note_added"),
        allowNull: false,
        field: "activity_type",
      },
      description: { type: DataTypes.STRING(500), allowNull: false },
      previousValue: { type: DataTypes.STRING(255), allowNull: true, field: "previous_value" },
      newValue: { type: DataTypes.STRING(255), allowNull: true, field: "new_value" },
    },
    {
      sequelize,
      modelName: "QuotationActivity",
      tableName: "quotation_activities",
      underscored: true,
      timestamps: true,
      updatedAt: false,
      indexes: [
        { fields: ["quotation_id"] },
        { fields: ["admin_id"] },
        { fields: ["created_at"] },
      ],
    },
  );
  return QuotationActivity;
};
