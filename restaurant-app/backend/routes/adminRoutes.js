const express = require("express");
const { getDashboardStats } = require("../controllers/adminController");
const { protect } = require("../middleware/authMiddleware");
const requireAdmin = require("../middleware/adminMiddleware");

const router = express.Router();

router.get("/stats", protect, requireAdmin, getDashboardStats);

module.exports = router;
