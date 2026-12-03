const Menu = require("../models/MenuItem");
const Customer = require("../models/Customer");
const Order = require("../models/Order");

/**
 * Resolve order line items from either multi-item cart payload (`items[]`)
 * or legacy single-dish payload (`foodItem` + `quantity`), verifying prices on server.
 */
async function buildOrderItems(body) {
  if (Array.isArray(body.items) && body.items.length > 0) {
    const resolved = [];
    for (const entry of body.items) {
      const qty = Math.max(1, Number(entry.quantity) || 1);
      const dish = entry.menuItem
        ? await Menu.findById(entry.menuItem)
        : await Menu.findOne({ name: entry.name });
      if (!dish) {
        throw Object.assign(new Error(`Unknown food item: ${entry.name || entry.menuItem}`), { statusCode: 400 });
      }
      resolved.push({
        menuItem: dish._id,
        name: dish.name,
        price: dish.price,
        quantity: qty,
      });
    }
    return resolved;
  }

  if (body.foodItem) {
    const qty = Math.max(1, Number(body.quantity) || 1);
    const dish = await Menu.findOne({ name: body.foodItem });
    if (!dish) {
      throw Object.assign(new Error("Unknown food item"), { statusCode: 400 });
    }
    return [
      {
        menuItem: dish._id,
        name: dish.name,
        price: dish.price,
        quantity: qty,
      },
    ];
  }

  throw Object.assign(new Error("Please include at least one dish in your order."), { statusCode: 400 });
}

async function createOrder(req, res, next) {
  try {
    const { customerName, mobile, address, notes } = req.body;
    if (!customerName || !mobile || !address) {
      return res.status(400).json({ error: "Customer name, mobile, and delivery address are required." });
    }

    const items = await buildOrderItems(req.body);
    const totalAmount = items.reduce((sum, it) => sum + it.price * it.quantity, 0);
    const primary = items[0];

    await Customer.updateOne(
      { mobile },
      { name: customerName, mobile, address },
      { upsert: true }
    );

    const order = await Order.create({
      user: req.user ? req.user._id : null,
      customerName,
      mobile,
      address,
      items,
      foodItem: items.length === 1 ? primary.name : `${primary.name} (+${items.length - 1} more)`,
      quantity: items.reduce((sum, it) => sum + it.quantity, 0),
      totalAmount,
      notes: notes || "",
    });

    res.status(201).json(order);
  } catch (err) {
    if (err.statusCode) res.status(err.statusCode);
    next(err);
  }
}

async function getMyOrders(req, res, next) {
  try {
    const query = req.user.mobile
      ? { $or: [{ user: req.user._id }, { mobile: req.user.mobile }] }
      : { user: req.user._id };
    const orders = await Order.find(query).sort({ createdAt: -1 });
    res.json(orders);
  } catch (err) {
    next(err);
  }
}

async function getAllOrders(req, res, next) {
  try {
    const filter = {};
    if (req.query.status && req.query.status !== "All") {
      filter.status = req.query.status;
    }
    const orders = await Order.find(filter)
      .populate("user", "name email")
      .sort({ createdAt: -1 });
    res.json(orders);
  } catch (err) {
    next(err);
  }
}

async function updateOrder(req, res, next) {
  try {
    const allowed = {};
    if (req.body.status) allowed.status = req.body.status;
    if (req.body.address) allowed.address = req.body.address;
    if (req.body.notes !== undefined) allowed.notes = req.body.notes;

    const updated = await Order.findByIdAndUpdate(req.params.id, allowed, {
      new: true,
      runValidators: true,
    });
    if (!updated) return res.status(404).json({ error: "Order not found." });
    res.json(updated);
  } catch (err) {
    next(err);
  }
}

async function deleteOrder(req, res, next) {
  try {
    const deleted = await Order.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ error: "Order not found." });
    res.json({ deleted: true, id: req.params.id });
  } catch (err) {
    next(err);
  }
}

module.exports = {
  createOrder,
  getMyOrders,
  getAllOrders,
  updateOrder,
  deleteOrder,
};
