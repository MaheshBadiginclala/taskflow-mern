import "dotenv/config";
import mongoose from "mongoose";
import { connectDB } from "../config/db.js";
import { Task } from "../models/Task.js";

const MONGODB_URI =
  process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/taskflow";

const daysFromNow = (days) => {
  const date = new Date();
  date.setDate(date.getDate() + days);
  return date;
};

const sampleTasks = [
  {
    title: "Design REST API endpoints for task management",
    description:
      "Implement GET, POST, PATCH, and DELETE endpoints with Express and Mongoose validation.",
    status: "completed",
    priority: "high",
    category: "Backend",
    dueDate: daysFromNow(-1),
    completedAt: new Date(),
  },
  {
    title: "Build responsive React Dashboard & Task Table",
    description:
      "Create summary cards for Total, Pending, Completed, and Overdue tasks with interactive views.",
    status: "in_progress",
    priority: "high",
    category: "Frontend",
    dueDate: daysFromNow(1),
  },
  {
    title: "Write automated API integration tests",
    description:
      "Verify CRUD operations, error responses, and MongoDB persistence using node:test and supertest.",
    status: "in_progress",
    priority: "medium",
    category: "Testing",
    dueDate: daysFromNow(2),
  },
  {
    title: "Review Code0 VS Code Extension workflows",
    description:
      "Inspect components, API routes, and test cases with Code0 and document findings in README.md.",
    status: "pending",
    priority: "high",
    category: "Documentation",
    dueDate: daysFromNow(-2), // Intentionally overdue so Overdue Tasks card shows live tracking
  },
  {
    title: "Configure MongoDB indexes for fast filtering",
    description:
      "Add compound index on status, priority, and dueDate in the Task schema.",
    status: "completed",
    priority: "medium",
    category: "Database",
    dueDate: daysFromNow(-3),
    completedAt: daysFromNow(-1),
  },
  {
    title: "Prepare walkthrough notes for technical interview",
    description:
      "Review how React state updates trigger Express REST requests and persist in MongoDB.",
    status: "pending",
    priority: "low",
    category: "Interview Prep",
    dueDate: daysFromNow(4),
  },
];

async function seedDatabase() {
  try {
    await connectDB(MONGODB_URI);
    await Task.deleteMany({});
    await Task.insertMany(sampleTasks);
    console.log(`Seeded ${sampleTasks.length} sample tasks into ${MONGODB_URI}`);
  } catch (error) {
    console.error("Failed to seed tasks:", error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
}

seedDatabase();
