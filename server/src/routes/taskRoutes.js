
import express from "express";

import {
  createTask,
  getTasks,
  updateTask,
  deleteTask,
} from "../controllers/taskController.js";

const router = express.Router();

// Create a task
router.post("/", createTask);

// Get all tasks or filter by status
router.get("/", getTasks);

// Update task status
router.patch("/:id", updateTask);

// Delete a task
router.delete("/:id", deleteTask);

export default router;
