const Reservation = require("../models/Reservation");

async function createReservation(req, res, next) {
  try {
    const { name, email, mobile, date, timeSlot, guests, specialRequest } = req.body;
    if (!name || !email || !mobile || !date || !timeSlot || !guests) {
      return res.status(400).json({ error: "All reservation fields are required." });
    }

    const reservation = await Reservation.create({
      user: req.user ? req.user._id : null,
      name,
      email,
      mobile,
      date,
      timeSlot,
      guests: Number(guests),
      specialRequest: specialRequest || "",
    });

    res.status(201).json(reservation);
  } catch (err) {
    next(err);
  }
}

async function getMyReservations(req, res, next) {
  try {
    const reservations = await Reservation.find({
      $or: [{ user: req.user._id }, { email: req.user.email }],
    }).sort({ date: -1, createdAt: -1 });
    res.json(reservations);
  } catch (err) {
    next(err);
  }
}

async function getAllReservations(_req, res, next) {
  try {
    const reservations = await Reservation.find().sort({ date: 1, createdAt: -1 });
    res.json(reservations);
  } catch (err) {
    next(err);
  }
}

async function updateReservationStatus(req, res, next) {
  try {
    const updated = await Reservation.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status },
      { new: true, runValidators: true }
    );
    if (!updated) return res.status(404).json({ error: "Reservation not found." });
    res.json(updated);
  } catch (err) {
    next(err);
  }
}

async function deleteReservation(req, res, next) {
  try {
    const deleted = await Reservation.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ error: "Reservation not found." });
    res.json({ deleted: true, id: req.params.id });
  } catch (err) {
    next(err);
  }
}

module.exports = {
  createReservation,
  getMyReservations,
  getAllReservations,
  updateReservationStatus,
  deleteReservation,
};
