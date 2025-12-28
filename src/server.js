require("dotenv").config();
const app = require("./app");
const express = require("express");
const connectDB = require("./config/db");

// Connect to the database
connectDB();
app.use(express.json());
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

//mongodb+srv://kaurpalakpreet6_db_user:pTMGIp6FSiHInkoX@cluster0.cylyn2j.mongodb.net/?appName=Cluster0