import { Calendar, CheckCircle2, Eye, Pencil, Trash2 } from "lucide-react";
import { StatusBadge } from "./StatusBadge.jsx";
import { formatDate, isOverdue } from "../utils/formatters.js";

const COLUMNS = [
  { id: "pending", title: "Pending", dotClass: "bg-slate-400" },
  { id: "in_progress", title: "In Progress", dotClass: "bg-sky-500" },
  { id: "completed", title: "Completed", dotClass: "bg-emerald-500" },
];

export function TaskBoard({
  tasks,
  onStatusChange,
  onToggleComplete,
  onView,
  onEdit,
  onDelete,
}) {
  return (
    <div className="grid gap-4 lg:grid-cols-3">
      {COLUMNS.map((col) => {
        const columnTasks = tasks.filter((t) => t.status === col.id);

        return (
          <section
            key={col.id}
            className="flex flex-col rounded-2xl border border-slate-200 bg-slate-100/60 p-3.5"
          >
            <div className="mb-3 flex items-center justify-between rounded-xl border border-violet-200 bg-white px-3.5 py-2.5 shadow-2xs">
              <div className="flex items-center gap-2">
                <span className={`h-2.5 w-2.5 rounded-full ${col.dotClass}`} />
                <h3 className="text-sm font-semibold text-slate-800">
                  {col.title}
                </h3>
              </div>
              <span className="rounded-full bg-violet-50 px-2.5 py-0.5 text-xs font-semibold text-violet-700">
                {columnTasks.length}
              </span>
            </div>

            <div className="space-y-3">
              {columnTasks.length === 0 ? (
                <div className="rounded-xl border border-dashed border-slate-300 bg-white/70 p-6 text-center text-xs text-slate-500">
                  No tasks in {col.title}
                </div>
              ) : (
                columnTasks.map((task) => {
                  const overdue = isOverdue(task);
                  const completed = task.status === "completed";

                  return (
                    <article
                      key={task._id}
                      className="rounded-xl border border-slate-200 bg-white p-4 shadow-2xs transition hover:border-violet-200"
                    >
                      <div className="flex flex-wrap items-center gap-1.5">
                        <StatusBadge value={task.priority} />
                        <span
                          className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-medium ${
                            overdue
                              ? "bg-rose-50 text-rose-700"
                              : "bg-slate-100 text-slate-600"
                          }`}
                        >
                          <Calendar className="h-3 w-3" />
                          {overdue ? "Overdue" : formatDate(task.dueDate)}
                        </span>
                        <StatusBadge value={task.status} />
                      </div>

                      <h4
                        className={`mt-2.5 text-sm font-semibold ${
                          completed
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

                      <div className="mt-3.5 flex items-center justify-between border-t border-slate-100 pt-2.5">
                        <select
                          value={task.status}
                          onChange={(e) =>
                            onStatusChange(task._id, e.target.value)
                          }
                          aria-label={`Move ${task.title}`}
                          className="rounded-lg border border-slate-200 bg-slate-50 px-2 py-1 text-xs font-medium text-slate-700 focus:border-violet-500 focus:outline-none"
                        >
                          <option value="pending">Pending</option>
                          <option value="in_progress">In Progress</option>
                          <option value="completed">Completed</option>
                        </select>

                        <div className="flex items-center gap-1">
                          <button
                            type="button"
                            onClick={() => onView(task)}
                            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
                            title="View Task"
                          >
                            <Eye className="h-4 w-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => onToggleComplete(task)}
                            className={`rounded-lg p-1.5 ${
                              completed
                                ? "text-emerald-600 hover:bg-emerald-50"
                                : "text-slate-400 hover:bg-emerald-50 hover:text-emerald-600"
                            }`}
                            title={
                              completed ? "Reopen Task" : "Mark Task Completed"
                            }
                          >
                            <CheckCircle2 className="h-4 w-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => onDelete(task)}
                            className="rounded-lg p-1.5 text-slate-400 hover:bg-rose-50 hover:text-rose-600"
                            title="Delete Task"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => onEdit(task)}
                            className="rounded-lg p-1.5 text-slate-400 hover:bg-violet-50 hover:text-violet-600"
                            title="Edit Task"
                          >
                            <Pencil className="h-4 w-4" />
                          </button>
                        </div>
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
