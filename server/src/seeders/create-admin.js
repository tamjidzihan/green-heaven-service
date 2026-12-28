require("dotenv").config();
const { Admin, sequelize } = require("../models");

async function createInitialAdmin() {
  const name = process.env.ADMIN_NAME;
  const email = process.env.ADMIN_EMAIL;
  const password = process.env.ADMIN_PASSWORD;

  if (!name || !email || !password) {
    throw new Error(
      "Set ADMIN_NAME, ADMIN_EMAIL, and ADMIN_PASSWORD before running the admin seeder.",
    );
  }
  if (password.length < 12) {
    throw new Error("ADMIN_PASSWORD must contain at least 12 characters.");
  }

  await sequelize.authenticate();
  const [admin, created] = await Admin.findOrCreate({
    where: { email: email.trim().toLowerCase() },
    defaults: {
      name: name.trim(),
      email: email.trim().toLowerCase(),
      password,
      role: "super_admin",
      isActive: true,
    },
  });

  if (!created) {
    console.log(`Admin already exists: ${admin.email}`);
  } else {
    console.log(`Created initial super administrator: ${admin.email}`);
  }
  await sequelize.close();
}

createInitialAdmin().catch((error) => {
  console.error(error.message);
  process.exitCode = 1;
});
