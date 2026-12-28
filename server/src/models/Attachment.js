const { DataTypes, Model } = require("sequelize");

class Attachment extends Model {}

module.exports = (sequelize) => {
  Attachment.init(
    {
      id: { type: DataTypes.BIGINT.UNSIGNED, autoIncrement: true, primaryKey: true },
      quotationId: { type: DataTypes.BIGINT.UNSIGNED, allowNull: false, field: "quotation_id" },
      originalName: { type: DataTypes.STRING(255), allowNull: false, field: "original_name" },
      storedName: { type: DataTypes.STRING(255), allowNull: false, field: "stored_name" },
      filePath: { type: DataTypes.STRING(500), allowNull: false, field: "file_path" },
      mimeType: { type: DataTypes.STRING(100), allowNull: false, field: "mime_type" },
      fileSize: { type: DataTypes.INTEGER.UNSIGNED, allowNull: false, field: "file_size" },
    },
    {
      sequelize,
      modelName: "Attachment",
      tableName: "attachments",
      underscored: true,
      timestamps: true,
      updatedAt: false,
      indexes: [{ fields: ["quotation_id"] }],
    },
  );
  return Attachment;
};
