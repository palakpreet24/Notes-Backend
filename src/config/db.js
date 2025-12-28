const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    await mongoose.connect(
      "mongodb+srv://kaurpalakpreet6_db_user:pTMGIp6FSiHInkoX@cluster0.cylyn2j.mongodb.net/?appName=Cluster0"
    );
    console.log("MongoDB connected 💙");
  } catch (error) {
    console.error("Database connection failed:", error);
    process.exit(1);
  }
};

module.exports = connectDB;
