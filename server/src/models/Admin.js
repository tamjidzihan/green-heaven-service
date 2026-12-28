const { DataTypes, Model } = require("sequelize");
const bcrypt = require("bcrypt");

class Admin extends Model {
  async verifyPassword(password) {
    return bcrypt.compare(password, this.password);
  }
}

module.exports = (sequelize) => {
  Admin.init(
    {
      id: {
        type: DataTypes.BIGINT.UNSIGNED,
        autoIncrement: true,
        primaryKey: true,
      },
      name: { type: DataTypes.STRING(120), allowNull: false },
      email: { type: DataTypes.STRING(190), allowNull: false, unique: true },
      password: { type: DataTypes.STRING(255), allowNull: false },
      role: {
        type: DataTypes.ENUM("super_admin", "admin"),
        allowNull: false,
        defaultValue: "admin",
      },
      isActive: {
        type: DataTypes.BOOLEAN,
        allowNull: false,
        defaultValue: true,
        field: "is_active",
      },
      lastLoginAt: { type: DataTypes.DATE, allowNull: true, field: "last_login_at" },
    },
    {
      sequelize,
      modelName: "Admin",
      tableName: "admins",
      underscored: true,
      timestamps: true,
      paranoid: false,
      defaultScope: { attributes: { exclude: ["password"] } },
      scopes: { withPassword: { attributes: {} } },
      hooks: {
        async beforeCreate(admin) {
          if (admin.changed("password")) {
            admin.password = await bcrypt.hash(admin.password, 12);
          }
        },
        async beforeUpdate(admin) {
          if (admin.changed("password")) {
            admin.password = await bcrypt.hash(admin.password, 12);
          }
        },
      },
    },
  );

  return Admin;
};
