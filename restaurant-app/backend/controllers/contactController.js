const ContactMessage = require("../models/ContactMessage");

async function submitContact(req, res, next) {
  try {
    const { name, email, subject, message } = req.body;
    if (!name || !email || !message) {
      return res.status(400).json({ error: "Name, email, and message are required." });
    }

    const doc = await ContactMessage.create({
      user: req.user ? req.user._id : null,
      name,
      email,
      subject: subject || "General Inquiry",
      message,
    });
    res.status(201).json(doc);
  } catch (err) {
    next(err);
  }
}

async function getAllContacts(_req, res, next) {
  try {
    const docs = await ContactMessage.find().sort({ createdAt: -1 });
    res.json(docs);
  } catch (err) {
    next(err);
  }
}

async function updateContactStatus(req, res, next) {
  try {
    const updated = await ContactMessage.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status },
      { new: true, runValidators: true }
    );
    if (!updated) return res.status(404).json({ error: "Message not found." });
    res.json(updated);
  } catch (err) {
    next(err);
  }
}

async function deleteContact(req, res, next) {
  try {
    const deleted = await ContactMessage.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ error: "Message not found." });
    res.json({ deleted: true, id: req.params.id });
  } catch (err) {
    next(err);
  }
}

module.exports = {
  submitContact,
  getAllContacts,
  updateContactStatus,
  deleteContact,
};
