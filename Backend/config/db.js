const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    const mongoUri =
      process.env.MONGO_URI ||
      "mongodb://127.0.0.1:27017/aijobportal";

    if (!mongoUri) {
      console.log("MONGO_URI not set; skipping MongoDB connection.");
      return;
    }

    await mongoose.connect(mongoUri, {
      serverSelectionTimeoutMS: 10000,
      family: 4
    });

    console.log("MongoDB Connected");
  } catch (error) {
    console.error(
      "MongoDB connection failed. Verify MONGO_URI, Atlas network access, and DNS resolution:",
      error.message
    );
    process.exit(1);
  }
};

module.exports = connectDB;