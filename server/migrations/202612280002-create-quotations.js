"use strict";

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable("quotations", {
      id: { type: Sequelize.BIGINT.UNSIGNED, autoIncrement: true, primaryKey: true },
      reference_number: { type: Sequelize.STRING(40), allowNull: false, unique: true },
      customer_name: { type: Sequelize.STRING(120), allowNull: false },
      company_name: { type: Sequelize.STRING(160), allowNull: true },
      email: { type: Sequelize.STRING(190), allowNull: true },
      phone: { type: Sequelize.STRING(40), allowNull: true },
      service_category: { type: Sequelize.STRING(160), allowNull: false },
      service_location: { type: Sequelize.STRING(255), allowNull: false },
      subject: { type: Sequelize.STRING(180), allowNull: false },
      message: { type: Sequelize.TEXT, allowNull: false },
      status: {
        type: Sequelize.ENUM(
          "pending",
          "under_review",
          "contacted",
          "quotation_sent",
          "approved",
          "rejected",
          "completed",
        ),
        allowNull: false,
        defaultValue: "pending",
      },
      created_at: { type: Sequelize.DATE, allowNull: false },
      updated_at: { type: Sequelize.DATE, allowNull: false },
    });
    await queryInterface.addIndex("quotations", ["status"]);
    await queryInterface.addIndex("quotations", ["service_category"]);
    await queryInterface.addIndex("quotations", ["customer_name"]);
    await queryInterface.addIndex("quotations", ["email"]);
    await queryInterface.addIndex("quotations", ["phone"]);
    await queryInterface.addIndex("quotations", ["created_at"]);
  },

  async down(queryInterface) {
    await queryInterface.dropTable("quotations");
  },
};
