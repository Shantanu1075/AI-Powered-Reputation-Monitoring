// ✅ Fix: This immediately invokes dotenv config before any other imports are evaluated
import "dotenv/config";
import express from "express";
import cors from "cors";
import analyzeRoute from "./routes/analyze.js";
import { connectDatabase } from "./src/config/db.js";

const app = express();
app.use(cors());
app.use(express.json());
app.use("/api/analyze", analyzeRoute);

app.get("/", (req, res) => {
  res.send("AI Reputation Manager API running");
});

const PORT = process.env.PORT || 5000;

const start = async () => {
  try {
    await connectDatabase();
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  } catch (error) {
    console.error("Failed to start server:", error.message);
    process.exit(1);
  }
};

start();
