
import "dotenv/config";

import { test } from "node:test";
import assert from "node:assert/strict";
import request from "supertest";

import app from "../src/app.js";
import "./helpers/testSetup.js";

// Test 1: Successfully create a task
test("should create a task with valid data", async () => {
  const response = await request(app)
    .post("/api/tasks")
    .send({
      title: "Complete assignment",
      description: "Finish the MERN task tracker",
      status: "To Do",
      priority: "High",
    });

  assert.equal(response.status, 201);
  assert.equal(response.body.success, true);
  assert.equal(response.body.data.title, "Complete assignment");
  assert.equal(response.body.data.status, "To Do");
  assert.equal(response.body.data.priority, "High");
});

// Test 2: Reject missing title
test("should reject task creation when title is missing", async () => {
  const response = await request(app)
    .post("/api/tasks")
    .send({
      description: "Task without a title",
    });

  assert.equal(response.status, 400);
  assert.equal(response.body.success, false);
});

// Test 3: Reject empty title
test("should reject an empty task title", async () => {
  const response = await request(app)
    .post("/api/tasks")
    .send({
      title: "",
    });

  assert.equal(response.status, 400);
  assert.equal(response.body.success, false);
});

// Test 4: Reject whitespace-only title
test("should reject a title containing only spaces", async () => {
  const response = await request(app)
    .post("/api/tasks")
    .send({
      title: "     ",
    });

  assert.equal(response.status, 400);
  assert.equal(response.body.success, false);
});

// Test 5: Reject title longer than 100 characters
test("should reject a title exceeding 100 characters", async () => {
  const response = await request(app)
    .post("/api/tasks")
    .send({
      title: "A".repeat(101),
    });

  assert.equal(response.status, 400);
  assert.equal(response.body.success, false);
});

// Test 6: Reject non-string title
test("should reject a numeric task title", async () => {
  const response = await request(app)
    .post("/api/tasks")
    .send({
      title: 12345,
    });

  assert.equal(response.status, 400);
  assert.equal(response.body.success, false);
});

// Test 7: Reject non-string description
test("should reject a description that is not a string", async () => {
  const response = await request(app)
    .post("/api/tasks")
    .send({
      title: "Valid task",
      description: {
        text: "Invalid description",
      },
    });

  assert.equal(response.status, 400);
  assert.equal(response.body.success, false);
});

// Test 8: Reject invalid priority
test("should reject an unsupported priority", async () => {
  const response = await request(app)
    .post("/api/tasks")
    .send({
      title: "Valid task",
      priority: "Urgent",
    });

  assert.equal(response.status, 400);
  assert.equal(response.body.success, false);
});

// Test 9: Reject invalid status
test("should reject an unsupported status", async () => {
  const response = await request(app)
    .post("/api/tasks")
    .send({
      title: "Valid task",
      status: "Completed",
    });

  assert.equal(response.status, 400);
  assert.equal(response.body.success, false);
});

// Test 10: Reject unsupported fields
test("should reject unsupported request fields", async () => {
  const response = await request(app)
    .post("/api/tasks")
    .send({
      title: "Valid task",
      dueDate: "2026-11-20",
    });

  assert.equal(response.status, 400);
  assert.equal(response.body.success, false);
});

// Test 11: Normalize padded strings and lowercase enum values
test("should normalize title, status and priority", async () => {
  const response = await request(app)
    .post("/api/tasks")
    .send({
      title: "  Complete assignment  ",
      description: "  Finish the project  ",
      status: "  in progress  ",
      priority: "  high  ",
    });

  assert.equal(response.status, 201);
  assert.equal(response.body.data.title, "Complete assignment");
  assert.equal(response.body.data.description, "Finish the project");
  assert.equal(response.body.data.status, "In Progress");
  assert.equal(response.body.data.priority, "High");
});

// Test 12: Reject an empty JSON object
test("should reject an empty request body", async () => {
  const response = await request(app)
    .post("/api/tasks")
    .send({});

  assert.equal(response.status, 400);
  assert.equal(response.body.success, false);
});

// Test 13: Reject malformed JSON
test("should reject malformed JSON", async () => {
  const response = await request(app)
    .post("/api/tasks")
    .set("Content-Type", "application/json")
    .send('{"title":"Broken task",}');

  assert.equal(response.status, 400);
  assert.equal(response.body.success, false);
  assert.equal(
    response.body.message,
    "Invalid JSON in request body"
  );
});
