const User = require("../models/User");
const Menu = require("../models/MenuItem");
const Order = require("../models/Order");
const Reservation = require("../models/Reservation");
const ContactMessage = require("../models/ContactMessage");

async function getDashboardStats(_req, res, next) {
  try {
    const [
      usersCount,
      menuCount,
      ordersCount,
      pendingOrdersCount,
      reservationsCount,
      pendingReservationsCount,
      unreadMessagesCount,
      revenueAgg,
    ] = await Promise.all([
      User.countDocuments({ role: "customer" }),
      Menu.countDocuments(),
      Order.countDocuments(),
      Order.countDocuments({ status: { $in: ["Pending", "Preparing"] } }),
      Reservation.countDocuments(),
      Reservation.countDocuments({ status: "Pending" }),
      ContactMessage.countDocuments({ status: "Unread" }),
      Order.aggregate([
        { $match: { status: { $ne: "Cancelled" } } },
        { $group: { _id: null, totalRevenue: { $sum: "$totalAmount" } } },
      ]),
    ]);

    res.json({
      usersCount,
      menuCount,
      ordersCount,
      pendingOrdersCount,
      reservationsCount,
      pendingReservationsCount,
      unreadMessagesCount,
      totalRevenue: revenueAgg[0]?.totalRevenue || 0,
    });
  } catch (err) {
    next(err);
  }
}

module.exports = { getDashboardStats };
