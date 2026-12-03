const express = require("express");
const {
  listMenu,
  createMenuItem,
  updateMenuItem,
  deleteMenuItem,
} = require("../controllers/menuController");
const { protect } = require("../middleware/authMiddleware");
const requireAdmin = require("../middleware/adminMiddleware");

const router = express.Router();

router.get("/", listMenu);
router.post("/", protect, requireAdmin, createMenuItem);
router.put("/:id", protect, requireAdmin, updateMenuItem);
router.delete("/:id", protect, requireAdmin, deleteMenuItem);

module.exports = router;
