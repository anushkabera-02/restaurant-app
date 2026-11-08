const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const { Menu, Customer, Order } = require("./models/models");
const seed = require("./seed");

const app = express();
app.use(cors());
app.use(express.json());

// ---- Menu ----
app.get("/api/menu", async (_req, res) => res.json(await Menu.find()));
app.post("/api/menu", async (req, res) => res.status(201).json(await Menu.create(req.body)));
app.put("/api/menu/:id", async (req, res) =>
  res.json(await Menu.findByIdAndUpdate(req.params.id, req.body, { new: true })));
app.delete("/api/menu/:id", async (req, res) => {
  await Menu.findByIdAndDelete(req.params.id);
  res.json({ deleted: true });
});

// ---- Orders ----
app.get("/api/orders", async (_req, res) => res.json(await Order.find().sort({ createdAt: -1 })));
app.post("/api/orders", async (req, res) => {
  try {
    const { customerName, mobile, foodItem, quantity, address } = req.body;
    const item = await Menu.findOne({ name: foodItem });
    if (!item) return res.status(400).json({ error: "Unknown food item" });
    const totalAmount = item.price * quantity; // Total Amount = Price x Quantity
    await Customer.updateOne({ mobile }, { name: customerName, mobile, address }, { upsert: true });
    const order = await Order.create({ customerName, mobile, foodItem, quantity, address, totalAmount });
    res.status(201).json(order);
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
});
app.put("/api/orders/:id", async (req, res) =>
  res.json(await Order.findByIdAndUpdate(req.params.id, req.body, { new: true })));
app.delete("/api/orders/:id", async (req, res) => {
  await Order.findByIdAndDelete(req.params.id);
  res.json({ deleted: true });
});

mongoose
  .connect(process.env.MONGO_URI || "mongodb://localhost:27017/restaurantDB")
  .then(async () => {
    // backend/seed.js is the source of truth: add or refresh its dishes and remove old ones on every start
    await Menu.deleteMany({ name: { $nin: seed.map((x) => x.name) } });
    await Promise.all(seed.map((s) => Menu.updateOne({ name: s.name }, { $set: s }, { upsert: true })));
    app.listen(5000, () => console.log("API running on http://localhost:5000"));
  })
  .catch((e) => console.error("MongoDB connection failed:", e.message));
