import cors from "cors";
import dotenv from "dotenv";
import express from "express";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.get("/api/health", (req, res) => {
  res.status(200).json({
    status: "running",
    message: "SehatSync backend is active",
  });
});

app.listen(PORT, () => {
  console.log(`SehatSync backend running on port ${PORT}`);
});
