import { useCallback, useEffect, useState } from "react";
import {
  Activity,
  CheckSquare,
  Kanban,
  List,
  Plus,
  RefreshCw,
  Search,
} from "lucide-react";
import { api } from "./api/client.js";
import { SummaryCards } from "./components/SummaryCards.jsx";
import { TaskList } from "./components/TaskList.jsx";
import { TaskBoard } from "./components/TaskBoard.jsx";
import { TaskFormModal } from "./components/TaskFormModal.jsx";
import { ConfirmDialog } from "./components/ConfirmDialog.jsx";

export default function App() {
  const [health, setHealth] = useState({
    status: "checking",
    database: "checking",
  });
  const [tasks, setTasks] = useState([]);
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(true);
  const [banner, setBanner] = useState(null);
  const [viewMode, setViewMode] = useState("list"); // "list" | "board"

  const [filters, setFilters] = useState({
    search: "",
    status: "all",
    priority: "all",
    sort: "newest",
  });

  const [formOpen, setFormOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const showBanner = useCallback((type, message) => {
    setBanner({ type, message });
    setTimeout(() => {
      setBanner((current) => (current?.message === message ? null : current));
    }, 4500);
  }, []);

  const loadData = useCallback(async () => {
    setLoading(true);
    try {
      const [healthRes, tasksRes] = await Promise.all([
        api.getHealth().catch(() => ({
          status: "offline",
          database: "disconnected",
        })),
        api.getTasks(filters),
      ]);
      setHealth(healthRes);
      setTasks(tasksRes.data);
      setSummary(tasksRes.summary);
    } catch (err) {
      setHealth({ status: "offline", database: "disconnected" });
      showBanner("error", err.message || "Unable to load tasks from API.");
    } finally {
      setLoading(false);
    }
  }, [filters, showBanner]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const handleSaveTask = async (payload) => {
    if (editingTask) {
      await api.updateTask(editingTask._id, payload);
      showBanner("success", "Task updated successfully.");
    } else {
      await api.createTask(payload);
      showBanner("success", "New task created.");
    }
    await loadData();
  };

  const handleStatusChange = async (taskId, nextStatus) => {
    try {
      await api.updateTask(taskId, { status: nextStatus });
      showBanner("success", "Task status updated.");
      await loadData();
    } catch (err) {
      showBanner("error", err.message);
    }
  };

  const handleToggleComplete = async (task) => {
    const nextStatus = task.status === "completed" ? "todo" : "completed";
    await handleStatusChange(task._id, nextStatus);
  };

  const handleConfirmDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      await api.deleteTask(deleteTarget._id);
      showBanner("success", `Deleted "${deleteTarget.title}".`);
      setDeleteTarget(null);
      await loadData();
    } catch (err) {
      showBanner("error", err.message);
    } finally {
      setDeleting(false);
    }
  };

  const isHealthy = health.status === "healthy";

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      {/* Header */}
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur-xs">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-indigo-600 text-white shadow-xs">
              <CheckSquare className="h-5 w-5" />
            </div>
            <div>
              <h1 className="text-lg font-bold tracking-tight text-slate-900">
                TaskFlow
              </h1>
              <p className="text-xs text-slate-500">
                MERN Stack Task & Workflow Manager
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <span
              className={`hidden items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium ring-1 ring-inset sm:inline-flex ${
                isHealthy
                  ? "bg-emerald-50 text-emerald-700 ring-emerald-600/20"
                  : "bg-rose-50 text-rose-700 ring-rose-600/20"
              }`}
            >
              <Activity className="h-3.5 w-3.5" />
              {isHealthy ? "API & MongoDB Connected" : "API Offline"}
            </span>

            <button
              type="button"
              onClick={loadData}
              disabled={loading}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-50"
            >
              <RefreshCw
                className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`}
              />
              Refresh
            </button>

            <button
              type="button"
              onClick={() => {
                setEditingTask(null);
                setFormOpen(true);
              }}
              className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-3.5 py-2 text-xs font-semibold text-white shadow-xs hover:bg-indigo-700"
            >
              <Plus className="h-4 w-4" />
              New Task
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl space-y-6 px-4 py-6 sm:px-6">
        {banner && (
          <div
            className={`flex items-center justify-between rounded-xl border px-4 py-3 text-sm ${
              banner.type === "error"
                ? "border-rose-200 bg-rose-50 text-rose-800"
                : "border-emerald-200 bg-emerald-50 text-emerald-800"
            }`}
          >
            <span>{banner.message}</span>
            <button
              type="button"
              onClick={() => setBanner(null)}
              className="text-xs font-semibold opacity-70 hover:opacity-100"
            >
              Dismiss
            </button>
          </div>
        )}

        <SummaryCards summary={summary} />

        {/* Filter & View Controls */}
        <section className="flex flex-col gap-3 rounded-xl border border-slate-200 bg-white p-4 shadow-xs lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-1 flex-wrap items-center gap-3">
            <div className="relative min-w-56 flex-1 sm:max-w-xs">
              <Search className="pointer-events-none absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
              <input
                type="text"
                value={filters.search}
                onChange={(e) =>
                  setFilters((prev) => ({ ...prev, search: e.target.value }))
                }
                placeholder="Search tasks or categories..."
                className="w-full rounded-lg border border-slate-300 py-2 pl-9 pr-3 text-sm focus:border-indigo-500 focus:outline-none"
              />
            </div>

            <select
              value={filters.status}
              onChange={(e) =>
                setFilters((prev) => ({ ...prev, status: e.target.value }))
              }
              aria-label="Filter by status"
              className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-700 focus:border-indigo-500 focus:outline-none"
            >
              <option value="all">All Statuses</option>
              <option value="todo">To Do</option>
              <option value="in_progress">In Progress</option>
              <option value="completed">Completed</option>
            </select>

            <select
              value={filters.priority}
              onChange={(e) =>
                setFilters((prev) => ({ ...prev, priority: e.target.value }))
              }
              aria-label="Filter by priority"
              className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-700 focus:border-indigo-500 focus:outline-none"
            >
              <option value="all">All Priorities</option>
              <option value="high">High</option>
              <option value="medium">Medium</option>
              <option value="low">Low</option>
            </select>

            <select
              value={filters.sort}
              onChange={(e) =>
                setFilters((prev) => ({ ...prev, sort: e.target.value }))
              }
              aria-label="Sort tasks"
              className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-700 focus:border-indigo-500 focus:outline-none"
            >
              <option value="newest">Sort: Newest</option>
              <option value="priority">Sort: Highest Priority</option>
              <option value="dueDate">Sort: Due Date</option>
            </select>
          </div>

          <div className="inline-flex self-start rounded-lg border border-slate-200 bg-slate-100 p-1">
            <button
              type="button"
              onClick={() => setViewMode("list")}
              className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition ${
                viewMode === "list"
                  ? "bg-white text-slate-900 shadow-2xs"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              <List className="h-3.5 w-3.5" />
              List
            </button>
            <button
              type="button"
              onClick={() => setViewMode("board")}
              className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition ${
                viewMode === "board"
                  ? "bg-white text-slate-900 shadow-2xs"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              <Kanban className="h-3.5 w-3.5" />
              Board
            </button>
          </div>
        </section>

        {/* Task Views */}
        {loading && tasks.length === 0 ? (
          <div className="space-y-3">
            {[1, 2, 3].map((item) => (
              <div
                key={item}
                className="h-20 animate-pulse rounded-xl border border-slate-200 bg-white"
              />
            ))}
          </div>
        ) : tasks.length === 0 ? (
          <div className="rounded-xl border border-dashed border-slate-300 bg-white p-12 text-center">
            <p className="text-sm font-medium text-slate-700">
              No tasks match your filters.
            </p>
            <p className="mt-1 text-xs text-slate-500">
              Click "New Task" to create a task or adjust your filter settings.
            </p>
          </div>
        ) : viewMode === "list" ? (
          <TaskList
            tasks={tasks}
            onToggleComplete={handleToggleComplete}
            onStatusChange={handleStatusChange}
            onEdit={(task) => {
              setEditingTask(task);
              setFormOpen(true);
            }}
            onDelete={setDeleteTarget}
          />
        ) : (
          <TaskBoard
            tasks={tasks}
            onStatusChange={handleStatusChange}
            onEdit={(task) => {
              setEditingTask(task);
              setFormOpen(true);
            }}
            onDelete={setDeleteTarget}
          />
        )}
      </main>

      {formOpen && (
        <TaskFormModal
          initialTask={editingTask}
          onSubmit={handleSaveTask}
          onClose={() => {
            setFormOpen(false);
            setEditingTask(null);
          }}
        />
      )}

      {deleteTarget && (
        <ConfirmDialog
          title="Delete Task"
          message={`Are you sure you want to delete "${deleteTarget.title}"?`}
          isSubmitting={deleting}
          onConfirm={handleConfirmDelete}
          onCancel={() => setDeleteTarget(null)}
        />
      )}
    </div>
  );
}
