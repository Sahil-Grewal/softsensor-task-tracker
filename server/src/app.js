import express from "express";
import cors from "cors";
import taskRoutes from "./routes/taskRoutes.js";
import { errorHandler } from "./middleware/errorHandler.js";
import apiLimiter from "./middleware/rateLimiter.js";
import helmet from "helmet";

const app = express();

app.use(helmet());
app.use(cors({ origin: process.env.CLIENT_URL, }));
app.use(express.json());
app.use("/api", apiLimiter);


app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Task Tracker API is running",
  });
});

app.use("/api/tasks", taskRoutes);

app.use(errorHandler);

export default app;
