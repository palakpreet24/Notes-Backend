const express = require("express");
const cors = require("cors");
const noteRoutes = require("./routes/noteRoutes");

const app = express();

app.use(cors());
app.use(express.json());


app.get("/", (req, res) => {
  res.send("Backend chal raha hai 💙");
});
app.use("/api/notes", noteRoutes);

module.exports = app;
