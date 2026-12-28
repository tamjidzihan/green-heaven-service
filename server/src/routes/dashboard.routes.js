const express = require("express");
const { requireAuth } = require("../middleware/auth.middleware");
const controller = require("../controllers/dashboard.controller");

const router = express.Router();
router.use(requireAuth);

router.get("/overview", controller.overview);
router.get("/statistics", controller.statistics);
router.get("/recent-quotations", controller.recent);
router.get("/category-statistics", controller.categoryStatistics);

module.exports = router;
