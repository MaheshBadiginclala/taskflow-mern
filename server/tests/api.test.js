import { describe, it, before, after, beforeEach } from "node:test";
import assert from "node:assert/strict";
import mongoose from "mongoose";
import request from "supertest";

import { createApp } from "../src/app.js";
import { connectDB } from "../src/config/db.js";
import { Task } from "../src/models/Task.js";

const TEST_DB_URI =
  process.env.TEST_MONGODB_URI || "mongodb://127.0.0.1:27017/taskflow_test";

process.env.NODE_ENV = "test";
const app = createApp();

describe("TaskFlow REST API & MongoDB Integration Tests", () => {
  before(async () => {
    await connectDB(TEST_DB_URI);
  });

  beforeEach(async () => {
    await Task.deleteMany({});
  });

  after(async () => {
    await Task.deleteMany({});
    await mongoose.disconnect();
  });

  it("GET /api/health returns healthy when MongoDB is connected", async () => {
    const res = await request(app).get("/api/health").expect(200);
    assert.equal(res.body.success, true);
    assert.equal(res.body.status, "healthy");
    assert.equal(res.body.database, "connected");
  });

  it("validates task input and rejects invalid IDs or missing records", async () => {
    const badCreate = await request(app)
      .post("/api/tasks")
      .send({ title: "A", priority: "urgent" })
      .expect(400);
    assert.equal(badCreate.body.success, false);

    await request(app).get("/api/tasks/invalid-id-123").expect(400);

    const missingId = new mongoose.Types.ObjectId().toString();
    await request(app).get(`/api/tasks/${missingId}`).expect(404);
  });

  it("creates, reads, updates, filters by title/status/priority, and tracks overdue & completedAt", async () => {
    const pastDate = new Date();
    pastDate.setDate(pastDate.getDate() - 2);

    const createRes = await request(app)
      .post("/api/tasks")
      .send({
        title: "Build Express API",
        description: "Set up CRUD routes with validation",
        priority: "high",
        status: "pending",
        dueDate: pastDate.toISOString(),
      })
      .expect(201);

    const taskId = createRes.body.data._id;
    assert.equal(createRes.body.data.title, "Build Express API");
    assert.equal(createRes.body.data.status, "pending");
    assert.equal(createRes.body.data.completedAt, null);

    await request(app)
      .post("/api/tasks")
      .send({
        title: "Style React dashboard",
        priority: "low",
        status: "in_progress",
      })
      .expect(201);

    // List & verify summary metrics (including overdue)
    const listRes = await request(app).get("/api/tasks").expect(200);
    assert.equal(listRes.body.count, 2);
    assert.equal(listRes.body.summary.total, 2);
    assert.equal(listRes.body.summary.pending, 2);
    assert.equal(listRes.body.summary.overdue, 1);

    // Search by title + filter by priority & status
    const filteredRes = await request(app)
      .get("/api/tasks?status=pending&priority=high&search=Express")
      .expect(200);
    assert.equal(filteredRes.body.count, 1);
    assert.equal(filteredRes.body.data[0]._id, taskId);

    // Mark completed -> completedAt set automatically
    const completedRes = await request(app)
      .patch(`/api/tasks/${taskId}`)
      .send({ status: "completed" })
      .expect(200);
    assert.equal(completedRes.body.data.status, "completed");
    assert.ok(completedRes.body.data.completedAt);

    // Reopen to pending -> completedAt cleared automatically
    const reopenedRes = await request(app)
      .patch(`/api/tasks/${taskId}`)
      .send({ status: "pending" })
      .expect(200);
    assert.equal(reopenedRes.body.data.completedAt, null);

    // Delete task
    await request(app).delete(`/api/tasks/${taskId}`).expect(200);
    const afterDelete = await request(app).get("/api/tasks").expect(200);
    assert.equal(afterDelete.body.count, 1);
  });
});
