import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import helmet from "helmet";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3002;

// middleware
app.use(cors());
app.use(helmet());
app.use(express.json());

// test route
app.get("/", (req, res) => {
  res.json({ status: "Backend running successfully 🚀" });
});

// start server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
