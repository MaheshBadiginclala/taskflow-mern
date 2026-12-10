import { Calendar, Pencil, Trash2 } from "lucide-react";
import { StatusBadge } from "./StatusBadge.jsx";
import { formatDate, isOverdue } from "../utils/formatters.js";

const COLUMNS = [
  { id: "todo", title: "To Do", dotClass: "bg-slate-400" },
  { id: "in_progress", title: "In Progress", dotClass: "bg-amber-500" },
  { id: "completed", title: "Completed", dotClass: "bg-emerald-500" },
];

export function TaskBoard({ tasks, onStatusChange, onEdit, onDelete }) {
  return (
    <div className="grid gap-4 lg:grid-cols-3">
      {COLUMNS.map((col) => {
        const columnTasks = tasks.filter((t) => t.status === col.id);

        return (
          <section
            key={col.id}
            className="flex flex-col rounded-xl border border-slate-200 bg-slate-100/70 p-3.5"
          >
            <div className="mb-3 flex items-center justify-between px-1">
              <div className="flex items-center gap-2">
                <span className={`h-2.5 w-2.5 rounded-full ${col.dotClass}`} />
                <h3 className="text-sm font-semibold text-slate-800">
                  {col.title}
                </h3>
              </div>
              <span className="rounded-full bg-white px-2 py-0.5 text-xs font-semibold text-slate-600 shadow-2xs">
                {columnTasks.length}
              </span>
            </div>

            <div className="space-y-3">
              {columnTasks.length === 0 ? (
                <div className="rounded-lg border border-dashed border-slate-300 bg-white/60 p-6 text-center text-xs text-slate-500">
                  No tasks in {col.title}
                </div>
              ) : (
                columnTasks.map((task) => {
                  const overdue = isOverdue(task);
                  return (
                    <article
                      key={task._id}
                      className="rounded-lg border border-slate-200 bg-white p-3.5 shadow-2xs"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <StatusBadge value={task.priority} />
                          <span className="rounded bg-slate-100 px-1.5 py-0.5 text-xs font-medium text-slate-600">
                            {task.category || "General"}
                          </span>
                        </div>
                        <div className="flex items-center gap-1">
                          <button
                            type="button"
                            onClick={() => onEdit(task)}
                            className="rounded p-1 text-slate-400 hover:bg-slate-100 hover:text-indigo-600"
                            title="Edit task"
                          >
                            <Pencil className="h-3.5 w-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => onDelete(task)}
                            className="rounded p-1 text-slate-400 hover:bg-rose-50 hover:text-rose-600"
                            title="Delete task"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>

                      <h4
                        className={`mt-2 text-sm font-semibold ${
                          task.status === "completed"
                            ? "text-slate-400 line-through"
                            : "text-slate-900"
                        }`}
                      >
                        {task.title}
                      </h4>

                      {task.description && (
                        <p className="mt-1 line-clamp-2 text-xs text-slate-600">
                          {task.description}
                        </p>
                      )}

                      <div className="mt-3 flex items-center justify-between border-t border-slate-100 pt-2.5">
                        <span
                          className={`inline-flex items-center gap-1 text-xs ${
                            overdue
                              ? "font-semibold text-rose-600"
                              : "text-slate-500"
                          }`}
                        >
                          <Calendar className="h-3 w-3" />
                          {formatDate(task.dueDate)}
                        </span>

                        <select
                          value={task.status}
                          onChange={(e) =>
                            onStatusChange(task._id, e.target.value)
                          }
                          aria-label={`Move ${task.title}`}
                          className="rounded border border-slate-200 bg-slate-50 px-2 py-1 text-xs font-medium text-slate-700 focus:border-indigo-500 focus:outline-none"
                        >
                          <option value="todo">To Do</option>
                          <option value="in_progress">In Progress</option>
                          <option value="completed">Completed</option>
                        </select>
                      </div>
                    </article>
                  );
                })
              )}
            </div>
          </section>
        );
      })}
    </div>
  );
}
