
import "dotenv/config";

import { test } from "node:test";
import assert from "node:assert/strict";
import request from "supertest";

import app from "../src/app.js";
import Task from "../src/models/Task.js";
import "./helpers/testSetup.js";

// Test 1: Fetch all tasks
test("should return all tasks", async () => {
  await Task.create([
    { title: "Task One" },
    { title: "Task Two" },
  ]);

  const response = await request(app)
    .get("/api/tasks");

  assert.equal(response.status, 200);
  assert.equal(response.body.success, true);
  assert.equal(response.body.count, 2);
  assert.equal(response.body.data.length, 2);
});

// Test 2: Filter tasks by status
test("should return tasks matching the requested status", async () => {
  await Task.create([
    { title: "Task One", status: "To Do" },
    { title: "Task Two", status: "Done" },
    { title: "Task Three", status: "To Do" },
  ]);

  const response = await request(app)
    .get("/api/tasks")
    .query({ status: "To Do" });

  assert.equal(response.status, 200);
  assert.equal(response.body.success, true);
  assert.equal(response.body.count, 2);

  assert.ok(
    response.body.data.every((task) => task.status === "To Do")
  );
});

// Test 3: Reject invalid status filter
test("should reject an invalid status filter", async () => {
  const response = await request(app)
    .get("/api/tasks")
    .query({ status: "Completed" });

  assert.equal(response.status, 400);
  assert.equal(response.body.success, false);
});

// Test 4: Normalize status filter
test("should normalize lowercase and padded status filters", async () => {
  await Task.create({
    title: "Task One",
    status: "To Do",
  });

  const response = await request(app)
    .get("/api/tasks")
    .query({ status: "  to do  " });

  assert.equal(response.status, 200);
  assert.equal(response.body.success, true);
  assert.equal(response.body.count, 1);
  assert.equal(response.body.data[0].status, "To Do");
});
