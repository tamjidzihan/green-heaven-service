"use strict";

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable("quotation_activities", {
      id: { type: Sequelize.BIGINT.UNSIGNED, autoIncrement: true, primaryKey: true },
      quotation_id: {
        type: Sequelize.BIGINT.UNSIGNED,
        allowNull: false,
        references: { model: "quotations", key: "id" },
        onUpdate: "CASCADE",
        onDelete: "CASCADE",
      },
      admin_id: {
        type: Sequelize.BIGINT.UNSIGNED,
        allowNull: true,
        references: { model: "admins", key: "id" },
        onUpdate: "CASCADE",
        onDelete: "SET NULL",
      },
      activity_type: {
        type: Sequelize.ENUM("created", "status_changed", "note_added"),
        allowNull: false,
      },
      description: { type: Sequelize.STRING(500), allowNull: false },
      previous_value: { type: Sequelize.STRING(255), allowNull: true },
      new_value: { type: Sequelize.STRING(255), allowNull: true },
      created_at: { type: Sequelize.DATE, allowNull: false },
    });
    await queryInterface.addIndex("quotation_activities", ["quotation_id"]);
    await queryInterface.addIndex("quotation_activities", ["admin_id"]);
  },

  async down(queryInterface) {
    await queryInterface.dropTable("quotation_activities");
  },
};
