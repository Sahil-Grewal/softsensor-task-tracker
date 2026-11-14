
import "dotenv/config";

import { test } from "node:test";
import assert from "node:assert/strict";
import mongoose from "mongoose";
import request from "supertest";

import app from "../src/app.js";
import Task from "../src/models/Task.js";
import "./helpers/testSetup.js";

// Test 1: Successfully delete a task
test("should successfully delete a task", async () => {
  const task = await Task.create({
    title: "Task to delete",
  });

  const response = await request(app)
    .delete(`/api/tasks/${task._id}`);

  assert.equal(response.status, 200);
  assert.equal(response.body.success, true);

  // Verify that the task no longer exists
  const deletedTask = await Task.findById(task._id);

  assert.equal(deletedTask, null);
});

// Test 2: Reject invalid MongoDB ID
test("should reject deletion with an invalid task ID", async () => {
  const response = await request(app)
    .delete("/api/tasks/12345");

  assert.equal(response.status, 400);
  assert.equal(response.body.success, false);
});

// Test 3: Return 404 for non-existent task
test("should return 404 when deleting a non-existent task", async () => {
  const nonExistentId = new mongoose.Types.ObjectId();

  const response = await request(app)
    .delete(`/api/tasks/${nonExistentId}`);

  assert.equal(response.status, 404);
  assert.equal(response.body.success, false);
});
