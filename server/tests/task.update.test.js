
import "dotenv/config";

import { test } from "node:test";
import assert from "node:assert/strict";
import mongoose from "mongoose";
import request from "supertest";

import app from "../src/app.js";
import Task from "../src/models/Task.js";
import "./helpers/testSetup.js";

// Test 1: Successfully update task status
test("should successfully update a task status", async () => {
  const task = await Task.create({
    title: "Test task",
    status: "To Do",
  });

  const response = await request(app)
    .patch(`/api/tasks/${task._id}`)
    .send({
      status: "In Progress",
    });

  assert.equal(response.status, 200);
  assert.equal(response.body.success, true);
  assert.equal(response.body.data.status, "In Progress");
});

// Test 2: Reject invalid MongoDB ID
test("should reject an invalid task ID", async () => {
  const response = await request(app)
    .patch("/api/tasks/12345")
    .send({
      status: "Done",
    });

  assert.equal(response.status, 400);
  assert.equal(response.body.success, false);
});

// Test 3: Return 404 for non-existent task
test("should return 404 when the task does not exist", async () => {
  const nonExistentId = new mongoose.Types.ObjectId();

  const response = await request(app)
    .patch(`/api/tasks/${nonExistentId}`)
    .send({
      status: "Done",
    });

  assert.equal(response.status, 404);
  assert.equal(response.body.success, false);
});

// Test 4: Reject invalid status
test("should reject an invalid task status", async () => {
  const task = await Task.create({
    title: "Test task",
  });

  const response = await request(app)
    .patch(`/api/tasks/${task._id}`)
    .send({
      status: "Completed",
    });

  assert.equal(response.status, 400);
  assert.equal(response.body.success, false);
});

// Test 5: Reject unsupported update fields
test("should reject unsupported fields during task update", async () => {
  const task = await Task.create({
    title: "Test task",
  });

  const response = await request(app)
    .patch(`/api/tasks/${task._id}`)
    .send({
      status: "Done",
      createdAt: new Date(),
    });

  assert.equal(response.status, 400);
  assert.equal(response.body.success, false);
});

// Test 6: Successfully update task title and description
test("should successfully update task title and description", async () => {
  const task = await Task.create({
    title: "Old title",
    description: "Old description",
  });

  const response = await request(app)
    .patch(`/api/tasks/${task._id}`)
    .send({
      title: "Updated title",
      description: "Updated description",
    });

  assert.equal(response.status, 200);
  assert.equal(response.body.data.title, "Updated title");
  assert.equal(response.body.data.description, "Updated description");
});

// Test 7: Successfully update task priority
test("should successfully update task priority", async () => {
  const task = await Task.create({
    title: "Test task",
    priority: "Low",
  });

  const response = await request(app)
    .patch(`/api/tasks/${task._id}`)
    .send({
      priority: "High",
    });

  assert.equal(response.status, 200);
  assert.equal(response.body.data.priority, "High");
});

// Test 8: Reject invalid task priority
test("should reject an invalid task priority", async () => {
  const task = await Task.create({
    title: "Test task",
  });

  const response = await request(app)
    .patch(`/api/tasks/${task._id}`)
    .send({
      priority: "Urgent",
    });

  assert.equal(response.status, 400);
  assert.equal(response.body.success, false);
});

// Test 9: Normalize padded and lowercase status
test("should normalize the updated task status", async () => {
  const task = await Task.create({
    title: "Test task",
  });

  const response = await request(app)
    .patch(`/api/tasks/${task._id}`)
    .send({
      status: "  done  ",
    });

  assert.equal(response.status, 200);
  assert.equal(response.body.data.status, "Done");
});

// Test 10: Reject an empty update body
test("should reject an empty update request", async () => {
  const task = await Task.create({
    title: "Test task",
  });

  const response = await request(app)
    .patch(`/api/tasks/${task._id}`)
    .send({});

  assert.equal(response.status, 400);
  assert.equal(response.body.success, false);
});
