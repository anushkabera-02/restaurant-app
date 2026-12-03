const mongoose = require("mongoose");

const menuItemSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Dish name is required"],
      trim: true,
      unique: true,
    },
    description: {
      type: String,
      trim: true,
      default: "",
    },
    price: {
      type: Number,
      required: [true, "Price is required"],
      min: [1, "Price must be at least 1"],
    },
    category: {
      type: String,
      required: true,
      enum: [
        "Starters",
        "Pizza & Burgers",
        "Breads",
        "Curries & Gravies",
        "Desserts",
        "Drinks",
      ],
      default: "Starters",
    },
    veg: {
      type: Boolean,
      default: true,
    },
    image: {
      type: String,
      trim: true,
      default: "",
    },
    available: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Menu", menuItemSchema, "menu");
