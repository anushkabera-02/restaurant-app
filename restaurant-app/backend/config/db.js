const mongoose = require("mongoose");

/**
 * Connect to MongoDB Atlas (or local MongoDB in development) using MONGODB_URI.
 * Always targets the `restaurant` database unless overridden by MONGODB_DB.
 */
async function connectDB() {
  const uri = process.env.MONGODB_URI || process.env.MONGO_URI;

  if (!uri) {
    if (process.env.NODE_ENV === "production") {
      throw new Error("MONGODB_URI environment variable is required in production.");
    }
    const fallbackUri = "mongodb://localhost:27017/restaurant";
    const conn = await mongoose.connect(fallbackUri, {
      dbName: process.env.MONGODB_DB || "restaurant",
    });
    console.log(`MongoDB connected (local fallback): ${conn.connection.host}/${conn.connection.name}`);
    return conn;
  }

  const conn = await mongoose.connect(uri, {
    dbName: process.env.MONGODB_DB || "restaurant",
  });
  console.log(`MongoDB connected: ${conn.connection.host}/${conn.connection.name}`);
  return conn;
}

module.exports = connectDB;
