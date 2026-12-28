import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import apiRouter from "./routes/api.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 8000;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use("/api", apiRouter);

app.get("/", (req, res) => {
  res.json({ message: "Personal Assistant (PA) API Server is running!" });
});

// Start DB and Server
connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`🚀 PA Server is running on http://localhost:${PORT}`);
  });
});