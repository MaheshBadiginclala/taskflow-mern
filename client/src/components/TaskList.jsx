import { Calendar, Check, CheckCircle2, Eye, Pencil, Trash2 } from "lucide-react";
import { StatusBadge } from "./StatusBadge.jsx";
import { formatDate, isOverdue } from "../utils/formatters.js";

export function TaskList({
  tasks,
  onToggleComplete,
  onStatusChange,
  onView,
  onEdit,
  onDelete,
}) {
  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xs">
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-slate-200 text-left text-sm">
          <thead className="bg-slate-50/80 text-xs font-semibold text-slate-500">
            <tr>
              <th className="px-5 py-3.5">Task Name</th>
              <th className="px-4 py-3.5">Priority</th>
              <th className="px-4 py-3.5">Due Date</th>
              <th className="px-4 py-3.5">Status</th>
              <th className="px-5 py-3.5 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {tasks.map((task) => {
              const completed = task.status === "completed";
              const overdue = isOverdue(task);

              return (
                <tr key={task._id} className="hover:bg-slate-50/70">
                  <td className="px-5 py-3.5">
                    <div className="flex items-start gap-3">
                      <button
                        type="button"
                        onClick={() => onToggleComplete(task)}
                        aria-label={
                          completed
                            ? `Reopen "${task.title}"`
                            : `Mark "${task.title}" completed`
                        }
                        className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition ${
                          completed
                            ? "border-emerald-600 bg-emerald-600 text-white"
                            : "border-slate-300 bg-white hover:border-violet-600"
                        }`}
                      >
                        {completed && <Check className="h-3.5 w-3.5" />}
                      </button>

                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <span
                            className={`font-semibold ${
                              completed
                                ? "text-slate-400 line-through"
                                : "text-slate-900"
                            }`}
                          >
                            {task.title}
                          </span>
                          {overdue && (
                            <span className="rounded-full bg-rose-50 px-2 py-0.5 text-[11px] font-semibold text-rose-700">
                              Overdue
                            </span>
                          )}
                        </div>
                        {task.description && (
                          <p className="mt-0.5 max-w-md truncate text-xs text-slate-500">
                            {task.description}
                          </p>
                        )}
                      </div>
                    </div>
                  </td>

                  <td className="px-4 py-3.5 whitespace-nowrap">
                    <StatusBadge value={task.priority} />
                  </td>

                  <td className="px-4 py-3.5 whitespace-nowrap">
                    <span
                      className={`inline-flex items-center gap-1.5 text-xs ${
                        overdue
                          ? "font-semibold text-rose-600"
                          : "text-slate-600"
                      }`}
                    >
                      <Calendar className="h-3.5 w-3.5 text-slate-400" />
                      {formatDate(task.dueDate)}
                    </span>
                  </td>

                  <td className="px-4 py-3.5 whitespace-nowrap">
                    <select
                      value={task.status}
                      onChange={(e) => onStatusChange(task._id, e.target.value)}
                      aria-label={`Change status for ${task.title}`}
                      className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 focus:border-violet-500 focus:outline-none"
                    >
                      <option value="pending">Pending</option>
                      <option value="in_progress">In Progress</option>
                      <option value="completed">Completed</option>
                    </select>
                  </td>

                  <td className="px-5 py-3.5 text-right whitespace-nowrap">
                    <div className="inline-flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => onView(task)}
                        className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 hover:text-slate-800"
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
                            : "text-slate-500 hover:bg-emerald-50 hover:text-emerald-600"
                        }`}
                        title={
                          completed ? "Reopen Task" : "Mark Task Completed"
                        }
                      >
                        <CheckCircle2 className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onEdit(task)}
                        className="rounded-lg p-1.5 text-slate-500 hover:bg-violet-50 hover:text-violet-600"
                        title="Edit Task"
                      >
                        <Pencil className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onDelete(task)}
                        className="rounded-lg p-1.5 text-slate-500 hover:bg-rose-50 hover:text-rose-600"
                        title="Delete Task"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
