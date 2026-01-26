import express from "express";
import cors from "cors";
import noteRoutes from "./routes/noteRoutes.js";
import aiRoutes from "./routes/aiRoutes.js";

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Backend chal raha hai 💙");
});

app.use("/api/notes", noteRoutes);
app.use("/api/ai", aiRoutes);

export default app;
