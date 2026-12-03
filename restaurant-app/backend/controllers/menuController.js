const Menu = require("../models/MenuItem");

async function listMenu(req, res, next) {
  try {
    const { search, category, veg, includeUnavailable } = req.query;
    const filter = {};

    if (category && category !== "All") {
      filter.category = category;
    }
    if (veg === "true" || veg === "false") {
      filter.veg = veg === "true";
    }
    if (includeUnavailable !== "true") {
      filter.available = { $ne: false };
    }
    if (search && search.trim()) {
      const regex = new RegExp(search.trim().replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "i");
      filter.$or = [{ name: regex }, { description: regex }, { category: regex }];
    }

    const items = await Menu.find(filter).sort({ category: 1, name: 1 });
    res.json(items);
  } catch (err) {
    next(err);
  }
}

async function createMenuItem(req, res, next) {
  try {
    const { name, description, price, category, veg, image, available } = req.body;
    if (!name || price === undefined) {
      return res.status(400).json({ error: "Dish name and price are required." });
    }
    const item = await Menu.create({
      name,
      description,
      price: Number(price),
      category,
      veg: veg !== undefined ? Boolean(veg) : true,
      image: image || "",
      available: available !== undefined ? Boolean(available) : true,
    });
    res.status(201).json(item);
  } catch (err) {
    next(err);
  }
}

async function updateMenuItem(req, res, next) {
  try {
    const updated = await Menu.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!updated) return res.status(404).json({ error: "Menu item not found." });
    res.json(updated);
  } catch (err) {
    next(err);
  }
}

async function deleteMenuItem(req, res, next) {
  try {
    const deleted = await Menu.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ error: "Menu item not found." });
    res.json({ deleted: true, id: req.params.id });
  } catch (err) {
    next(err);
  }
}

module.exports = { listMenu, createMenuItem, updateMenuItem, deleteMenuItem };
