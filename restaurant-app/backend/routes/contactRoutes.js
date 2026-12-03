const express = require("express");
const {
  submitContact,
  getAllContacts,
  updateContactStatus,
  deleteContact,
} = require("../controllers/contactController");
const { protect, optionalAuth } = require("../middleware/authMiddleware");
const requireAdmin = require("../middleware/adminMiddleware");

const router = express.Router();

router.post("/", optionalAuth, submitContact);
router.get("/", protect, requireAdmin, getAllContacts);
router.patch("/:id", protect, requireAdmin, updateContactStatus);
router.delete("/:id", protect, requireAdmin, deleteContact);

module.exports = router;
