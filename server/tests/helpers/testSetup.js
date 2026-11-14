
import "dotenv/config";

import { before, beforeEach, after } from "node:test";
import mongoose from "mongoose";
import Task from "../../src/models/Task.js";

// Connect to the test database before running tests
before(async () => {
  const testDatabaseUri = process.env.MONGODB_TEST_URI;

  if (!testDatabaseUri) {
    throw new Error("MONGODB_TEST_URI is not configured");
  }

  // Prevent tests from accidentally using the development database
  const databaseName = new URL(testDatabaseUri).pathname
    .slice(1)
    .split("?")[0];

  if (databaseName !== "task_tracker_test") {
    throw new Error(
      "Tests must use the task_tracker_test database"
    );
  }

  await mongoose.connect(testDatabaseUri);

  console.log("Connected to test database");
});

// Clear the collection before every individual test
beforeEach(async () => {
  await Task.deleteMany({});
});

// Clean up and disconnect after all tests
after(async () => {
  if (mongoose.connection.readyState === 1) {
    await Task.deleteMany({});
    await mongoose.disconnect();

    console.log("Disconnected from test database");
  }
});
