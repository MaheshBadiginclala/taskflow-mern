import { Task } from "../models/Task.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { createHttpError, escapeRegex } from "../utils/httpError.js";

const PRIORITY_WEIGHT = { high: 3, medium: 2, low: 1 };

/**
 * Computes global dashboard summary counts across all stored tasks.
 */
async function buildSummaryStats() {
  const allTasks = await Task.find().select("status dueDate").lean();

  const startOfToday = new Date();
  startOfToday.setHours(0, 0, 0, 0);

  const total = allTasks.length;
  const pendingOnly = allTasks.filter((t) => t.status === "pending").length;
  const inProgress = allTasks.filter((t) => t.status === "in_progress").length;
  const pending = pendingOnly + inProgress;
  const completed = allTasks.filter((t) => t.status === "completed").length;
  const overdue = allTasks.filter(
    (t) =>
      t.status !== "completed" &&
      t.dueDate !== null &&
      new Date(t.dueDate) < startOfToday
  ).length;
  const completionRate = total > 0 ? Math.round((completed / total) * 100) : 0;

  return {
    total,
    pending,
    pendingOnly,
    inProgress,
    completed,
    overdue,
    completionRate,
  };
}

/**
 * GET /api/tasks
 * Lists tasks with filtering (status, priority, category, search by title)
 * and sorting (newest, dueDate, priority), plus dashboard summary metrics.
 */
export const listTasks = asyncHandler(async (req, res) => {
  const { status, priority, category, search, sort } = req.query;
  const filter = {};

  if (status && status !== "all") {
    if (status === "overdue") {
      const startOfToday = new Date();
      startOfToday.setHours(0, 0, 0, 0);
      filter.status = { $ne: "completed" };
      filter.dueDate = { $lt: startOfToday };
    } else {
      filter.status = status;
    }
  }
  if (priority && priority !== "all") {
    filter.priority = priority;
  }
  if (category && category !== "all") {
    filter.category = category;
  }
  if (search && search.trim()) {
    const pattern = new RegExp(escapeRegex(search.trim()), "i");
    filter.title = pattern;
  }

  let sortOrder = { createdAt: -1 };
  if (sort === "dueDate") {
    sortOrder = { dueDate: 1, createdAt: -1 };
  }

  let tasks = await Task.find(filter).sort(sortOrder).lean();

  if (sort === "priority") {
    tasks = tasks.sort(
      (a, b) =>
        (PRIORITY_WEIGHT[b.priority] || 0) - (PRIORITY_WEIGHT[a.priority] || 0)
    );
  }

  const summary = await buildSummaryStats();

  res.json({
    success: true,
    count: tasks.length,
    summary,
    data: tasks,
  });
});

/**
 * GET /api/tasks/:id
 */
export const getTaskById = asyncHandler(async (req, res) => {
  const task = await Task.findById(req.params.id).lean();
  if (!task) {
    throw createHttpError(404, "Task not found.");
  }

  res.json({
    success: true,
    data: task,
  });
});

/**
 * POST /api/tasks
 */
export const createTask = asyncHandler(async (req, res) => {
  const { title, description, status, priority, category, dueDate } = req.body;

  const task = await Task.create({
    title,
    description,
    status,
    priority,
    category: category?.trim() || "General",
    dueDate: dueDate || null,
    completedAt: status === "completed" ? new Date() : null,
  });

  res.status(201).json({
    success: true,
    message: "Task created successfully.",
    data: task,
  });
});

/**
 * PATCH /api/tasks/:id
 * Updates task fields and automatically manages `completedAt` when status changes.
 */
export const updateTask = asyncHandler(async (req, res) => {
  const existing = await Task.findById(req.params.id);
  if (!existing) {
    throw createHttpError(404, "Task not found.");
  }

  const mutableFields = [
    "title",
    "description",
    "status",
    "priority",
    "category",
    "dueDate",
  ];

  for (const field of mutableFields) {
    if (req.body[field] !== undefined) {
      if (field === "dueDate" && req.body.dueDate === "") {
        existing.dueDate = null;
      } else if (field === "category") {
        existing.category = String(req.body.category || "").trim() || "General";
      } else {
        existing[field] = req.body[field];
      }
    }
  }

  if (req.body.status !== undefined) {
    if (req.body.status === "completed" && !existing.completedAt) {
      existing.completedAt = new Date();
    } else if (req.body.status !== "completed") {
      existing.completedAt = null;
    }
  }

  await existing.save();

  res.json({
    success: true,
    message: "Task updated successfully.",
    data: existing,
  });
});

/**
 * DELETE /api/tasks/:id
 */
export const deleteTask = asyncHandler(async (req, res) => {
  const task = await Task.findByIdAndDelete(req.params.id);
  if (!task) {
    throw createHttpError(404, "Task not found.");
  }

  res.json({
    success: true,
    message: "Task deleted successfully.",
    data: { deletedTaskId: task._id },
  });
});
