
import express from "express";
import cors from "cors";

import taskRoutes from "./routes/taskRoutes.js";
import {errorHandler} from "./middleware/errorHandler.js";

const app = express();

// Middleware
app.use(cors({
  origin: process.env.CLIENT_URL,
}));

app.use(express.json());

// Basic test route
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Task Tracker API is running",
  });
});

// Task routes
app.use("/api/tasks", taskRoutes);

// Error handling middleware (must be registered last)
app.use(errorHandler);

export default app;
