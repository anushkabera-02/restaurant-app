const express = require("express");
const {
  createReservation,
  getMyReservations,
  getAllReservations,
  updateReservationStatus,
  deleteReservation,
} = require("../controllers/reservationController");
const { protect, optionalAuth } = require("../middleware/authMiddleware");
const requireAdmin = require("../middleware/adminMiddleware");

const router = express.Router();

router.post("/", optionalAuth, createReservation);
router.get("/my", protect, getMyReservations);
router.get("/", protect, requireAdmin, getAllReservations);
router.patch("/:id", protect, requireAdmin, updateReservationStatus);
router.delete("/:id", protect, requireAdmin, deleteReservation);

module.exports = router;
