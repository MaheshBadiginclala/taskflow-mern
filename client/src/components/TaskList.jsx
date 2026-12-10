import { Calendar, Check, Pencil, Trash2 } from "lucide-react";
import { StatusBadge } from "./StatusBadge.jsx";
import { formatDate, isOverdue } from "../utils/formatters.js";

export function TaskList({
  tasks,
  onToggleComplete,
  onStatusChange,
  onEdit,
  onDelete,
}) {
  return (
    <div className="space-y-3">
      {tasks.map((task) => {
        const completed = task.status === "completed";
        const overdue = isOverdue(task);

        return (
          <article
            key={task._id}
            className="flex flex-col justify-between gap-4 rounded-xl border border-slate-200 bg-white p-4 shadow-xs transition hover:border-slate-300 sm:flex-row sm:items-center"
          >
            <div className="flex items-start gap-3.5">
              <button
                type="button"
                onClick={() => onToggleComplete(task)}
                aria-label={
                  completed ? `Reopen "${task.title}"` : `Complete "${task.title}"`
                }
                className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition ${
                  completed
                    ? "border-emerald-600 bg-emerald-600 text-white"
                    : "border-slate-300 bg-white hover:border-indigo-500"
                }`}
              >
                {completed && <Check className="h-3.5 w-3.5" />}
              </button>

              <div className="min-w-0 space-y-1.5">
                <div className="flex flex-wrap items-center gap-2">
                  <h3
                    className={`text-sm font-semibold ${
                      completed
                        ? "text-slate-400 line-through"
                        : "text-slate-900"
                    }`}
                  >
                    {task.title}
                  </h3>
                  <StatusBadge value={task.priority} />
                  <span className="rounded-md bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-600">
                    {task.category || "General"}
                  </span>
                  {overdue && (
                    <span className="rounded-md bg-rose-50 px-2 py-0.5 text-xs font-semibold text-rose-700">
                      Overdue
                    </span>
                  )}
                </div>

                {task.description && (
                  <p className="text-xs leading-relaxed text-slate-600">
                    {task.description}
                  </p>
                )}

                <div className="flex items-center gap-3 text-xs text-slate-500">
                  <span className="inline-flex items-center gap-1">
                    <Calendar className="h-3.5 w-3.5" />
                    {formatDate(task.dueDate)}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex shrink-0 items-center justify-end gap-2">
              <select
                value={task.status}
                onChange={(e) => onStatusChange(task._id, e.target.value)}
                aria-label={`Change status for ${task.title}`}
                className="rounded-lg border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 focus:border-indigo-500 focus:outline-none"
              >
                <option value="todo">To Do</option>
                <option value="in_progress">In Progress</option>
                <option value="completed">Completed</option>
              </select>

              <button
                type="button"
                onClick={() => onEdit(task)}
                className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 hover:text-indigo-600"
                title="Edit task"
              >
                <Pencil className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={() => onDelete(task)}
                className="rounded-lg p-1.5 text-slate-500 hover:bg-rose-50 hover:text-rose-600"
                title="Delete task"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          </article>
        );
      })}
    </div>
  );
}
