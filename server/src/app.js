import express from "express";
import cors from "cors";
import taskRoutes from "./routes/taskRoutes.js";
import { errorHandler } from "./middleware/errorHandler.js";
import apiLimiter from "./middleware/rateLimiter.js";

const app = express();

app.use(cors({ origin: process.env.CLIENT_URL, }));
app.use(apiLimiter);

app.use(express.json());

app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Task Tracker API is running",
  });
});

app.use("/api/tasks", taskRoutes);

app.use(errorHandler);

export default app;
