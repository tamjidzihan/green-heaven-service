const env = require("./env");
const AppError = require("../utils/AppError");

const corsOptions = {
  credentials: true,
  origin(origin, callback) {
    if (!origin || env.corsOrigins.includes(origin)) {
      callback(null, true);
      return;
    }
    callback(new AppError("Origin is not allowed.", 403, "CORS_ORIGIN_DENIED"));
  },
};

module.exports = corsOptions;
