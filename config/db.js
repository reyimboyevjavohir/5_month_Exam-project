const mongoose = require("mongoose");

async function connectDB() {
  try {
    await mongoose.connect(process.env.MONGO_URL);
    console.log("MongoDB ulandi");
  } catch (error) {
    console.error("MongoDB ulanish xatosi:", error.message);
    process.exit(1);
  }
}

module.exports = connectDB;