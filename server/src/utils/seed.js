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
    title: "Build responsive React Task Board & List View",
    description:
      "Create interactive filter controls, status badges, and modal forms for creating and editing tasks.",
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
    title: "Document 3–5 Code0 VS Code Extension activities",
    description:
      "Review components, API routes, and test cases with Code0 and document findings in README.md.",
    status: "todo",
    priority: "high",
    category: "Documentation",
    dueDate: daysFromNow(2),
  },
  {
    title: "Configure MongoDB indexes for fast filtering",
    description:
      "Add compound index on status, priority, and dueDate in the Task schema.",
    status: "completed",
    priority: "medium",
    category: "Database",
    dueDate: daysFromNow(-2),
    completedAt: daysFromNow(-1),
  },
  {
    title: "Prepare walkthrough notes for technical interview",
    description:
      "Review how React state updates trigger Express REST requests and persist in MongoDB.",
    status: "todo",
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
