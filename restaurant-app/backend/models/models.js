const mongoose = require("mongoose");

const Menu = mongoose.model("Menu", new mongoose.Schema({
  name: { type: String, required: true },
  description: String,
  price: { type: Number, required: true },
  category: { type: String, default: "Starters" },
  veg: { type: Boolean, default: true },
  image: String,
}), "menu");

const Customer = mongoose.model("Customer", new mongoose.Schema({
  name: { type: String, required: true },
  mobile: { type: String, required: true },
  address: String,
}), "customers");

const Order = mongoose.model("Order", new mongoose.Schema({
  customerName: { type: String, required: true },
  mobile: { type: String, required: true },
  foodItem: { type: String, required: true },
  quantity: { type: Number, required: true, min: 1 },
  address: { type: String, required: true },
  totalAmount: { type: Number, required: true },
  createdAt: { type: Date, default: Date.now },
}), "orders");

module.exports = { Menu, Customer, Order };
