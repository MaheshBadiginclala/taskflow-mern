import { useCallback, useEffect, useState } from "react";
import { Kanban, List, Plus, RefreshCw, Search } from "lucide-react";
import { api } from "./api/client.js";
import { Sidebar } from "./components/Sidebar.jsx";
import { SummaryCards } from "./components/SummaryCards.jsx";
import { SearchFilterBar } from "./components/SearchFilterBar.jsx";
import { TaskList } from "./components/TaskList.jsx";
import { TaskBoard } from "./components/TaskBoard.jsx";
import { TaskFormModal } from "./components/TaskFormModal.jsx";
import { TaskDetailModal } from "./components/TaskDetailModal.jsx";
import { ConfirmDialog } from "./components/ConfirmDialog.jsx";

const DEFAULT_FILTERS = {
  search: "",
  status: "all",
  priority: "all",
  sort: "newest",
};

export default function App() {
  const [activeNav, setActiveNav] = useState("dashboard"); // "dashboard" | "manage" | "search"
  const [viewMode, setViewMode] = useState("list"); // "list" | "board"

  const [health, setHealth] = useState({
    status: "checking",
    database: "checking",
  });
  const [tasks, setTasks] = useState([]);
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(true);
  const [banner, setBanner] = useState(null);

  const [filters, setFilters] = useState(DEFAULT_FILTERS);

  const [formOpen, setFormOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [viewingTask, setViewingTask] = useState(null);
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

  const handleFilterChange = (next) => {
    setFilters((prev) => ({ ...prev, ...next }));
  };

  const handleResetFilters = () => {
    setFilters(DEFAULT_FILTERS);
  };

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
    const nextStatus = task.status === "completed" ? "pending" : "completed";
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

  const pageHeading =
    activeNav === "dashboard"
      ? {
          title: "Dashboard",
          subtitle: "Track Total, Pending, Completed, and Overdue tasks in one place",
        }
      : activeNav === "manage"
      ? {
          title: "Manage Tasks",
          subtitle: "View all tasks, edit details, delete, or mark tasks completed",
        }
      : {
          title: "Search & Filter",
          subtitle: "Search by title and filter by Pending, Completed, or Priority",
        };

  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900 lg:flex-row">
      <Sidebar
        activeNav={activeNav}
        onSelectNav={(nav) => {
          setActiveNav(nav);
          if (nav === "manage") setViewMode("board");
          if (nav === "dashboard") setViewMode("list");
        }}
        onOpenAddTask={() => {
          setEditingTask(null);
          setFormOpen(true);
        }}
        isHealthy={isHealthy}
      />

      <div className="flex min-w-0 flex-1 flex-col">
        {/* Top Bar */}
        <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/95 px-4 py-3 backdrop-blur-xs sm:px-6">
          <div className="mx-auto flex max-w-6xl items-center justify-between gap-3">
            <div className="relative hidden max-w-sm flex-1 sm:block">
              <Search className="pointer-events-none absolute left-3.5 top-2.5 h-4 w-4 text-slate-400" />
              <input
                type="text"
                value={filters.search}
                onChange={(e) => handleFilterChange({ search: e.target.value })}
                placeholder="Search tasks by title..."
                className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pr-3 pl-10 text-xs text-slate-800 placeholder:text-slate-400 focus:border-violet-400 focus:bg-white focus:outline-none"
              />
            </div>

            <div className="flex flex-1 items-center justify-end gap-2.5 sm:flex-initial">
              <button
                type="button"
                onClick={loadData}
                disabled={loading}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-50"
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
                className="inline-flex items-center gap-1.5 rounded-xl bg-violet-600 px-4 py-2 text-xs font-semibold text-white shadow-xs hover:bg-violet-700"
              >
                <Plus className="h-4 w-4" />
                New Task
              </button>
            </div>
          </div>
        </header>

        {/* Main Workspace */}
        <main className="mx-auto w-full max-w-6xl flex-1 space-y-6 px-4 py-6 sm:px-6">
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

          {/* Section Title + List/Board Switcher */}
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h1 className="text-xl font-bold tracking-tight text-slate-900">
                {pageHeading.title}
              </h1>
              <p className="mt-0.5 text-xs text-slate-500">
                {pageHeading.subtitle}
              </p>
            </div>

            <div className="flex items-center gap-2 self-start sm:self-auto">
              <div className="inline-flex rounded-xl border border-slate-200 bg-white p-1 shadow-2xs">
                <button
                  type="button"
                  onClick={() => setViewMode("list")}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition ${
                    viewMode === "list"
                      ? "bg-violet-600 text-white"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  <List className="h-3.5 w-3.5" />
                  List View
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode("board")}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition ${
                    viewMode === "board"
                      ? "bg-violet-600 text-white"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  <Kanban className="h-3.5 w-3.5" />
                  Board View
                </button>
              </div>
            </div>
          </div>

          {/* Dashboard KPI Cards */}
          {activeNav === "dashboard" && (
            <SummaryCards
              summary={summary}
              onQuickFilter={(status) => handleFilterChange({ status })}
            />
          )}

          {/* Search & Filter Controls */}
          <SearchFilterBar
            filters={filters}
            onFilterChange={handleFilterChange}
            onReset={handleResetFilters}
            expanded={activeNav === "search"}
          />

          {/* Tasks Display */}
          {loading && tasks.length === 0 ? (
            <div className="space-y-3">
              {[1, 2, 3].map((item) => (
                <div
                  key={item}
                  className="h-20 animate-pulse rounded-2xl border border-slate-200 bg-white"
                />
              ))}
            </div>
          ) : tasks.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center">
              <p className="text-sm font-semibold text-slate-700">
                No tasks match your current search or filter.
              </p>
              <p className="mt-1 text-xs text-slate-500">
                Click "+ New Task" to add a task or reset your filters.
              </p>
            </div>
          ) : viewMode === "list" ? (
            <TaskList
              tasks={tasks}
              onToggleComplete={handleToggleComplete}
              onStatusChange={handleStatusChange}
              onView={setViewingTask}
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
              onToggleComplete={handleToggleComplete}
              onView={setViewingTask}
              onEdit={(task) => {
                setEditingTask(task);
                setFormOpen(true);
              }}
              onDelete={setDeleteTarget}
            />
          )}
        </main>
      </div>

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

      {viewingTask && (
        <TaskDetailModal
          task={viewingTask}
          onClose={() => setViewingTask(null)}
          onToggleComplete={handleToggleComplete}
          onEdit={(task) => {
            setEditingTask(task);
            setFormOpen(true);
          }}
          onDelete={setDeleteTarget}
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
