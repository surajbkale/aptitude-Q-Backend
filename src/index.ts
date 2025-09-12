import dotenv from "dotenv";
dotenv.config();
import express from "express";
import helmet from "helmet";
import cors from "cors";
import rateLimit from "express-rate-limit";
import { PORT } from "./config";
import authRoutes from "./routes/auth.route";
import { authMiddleware } from "./middlewares/auth.middleware";

const app = express();
app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(rateLimit({ windowMs: 15 * 60 * 1000, max: 100 }));

app.get("/health-check", authMiddleware, (req, res) => {
  res.json({
    message: "working fine",
  });
});

app.use("/api/v1", authRoutes);

app.listen(5000);
