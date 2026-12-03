const mongoose = require("mongoose");

/**
 * Connect to MongoDB using MONGODB_URI (preferred) or MONGO_URI,
 * falling back to local Docker/standalone MongoDB database `restaurant`.
 */
async function connectDB() {
  const uri =
    process.env.MONGODB_URI ||
    process.env.MONGO_URI ||
    "mongodb://localhost:27017/restaurant";

  const conn = await mongoose.connect(uri);
  console.log(`MongoDB connected: ${conn.connection.host}/${conn.connection.name}`);
  return conn;
}

module.exports = connectDB;
