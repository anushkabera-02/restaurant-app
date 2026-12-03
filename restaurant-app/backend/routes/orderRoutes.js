const express = require("express");
const {
  createOrder,
  getMyOrders,
  getAllOrders,
  updateOrder,
  deleteOrder,
} = require("../controllers/orderController");
const { protect, optionalAuth } = require("../middleware/authMiddleware");
const requireAdmin = require("../middleware/adminMiddleware");

const router = express.Router();

router.post("/", optionalAuth, createOrder);
router.get("/my", protect, getMyOrders);
router.get("/", protect, requireAdmin, getAllOrders);
router.put("/:id", protect, requireAdmin, updateOrder);
router.delete("/:id", protect, requireAdmin, deleteOrder);

module.exports = router;
