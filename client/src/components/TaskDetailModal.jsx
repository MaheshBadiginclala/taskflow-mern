import { Calendar, CheckCircle2, Clock, Pencil, Trash2 } from "lucide-react";
import { Modal } from "./Modal.jsx";
import { StatusBadge } from "./StatusBadge.jsx";
import { formatDate, isOverdue } from "../utils/formatters.js";

export function TaskDetailModal({
  task,
  onClose,
  onToggleComplete,
  onEdit,
  onDelete,
}) {
  if (!task) return null;

  const overdue = isOverdue(task);
  const completed = task.status === "completed";

  return (
    <Modal title="Task Details" subtitle="Inspect full task information" onClose={onClose}>
      <div className="space-y-4">
        <div className="flex flex-wrap items-center gap-2">
          <StatusBadge value={task.status} />
          <StatusBadge value={task.priority} />
          {overdue && (
            <span className="rounded-full bg-rose-50 px-2.5 py-0.5 text-xs font-semibold text-rose-700 ring-1 ring-inset ring-rose-600/20">
              Overdue
            </span>
          )}
        </div>

        <div>
          <h3 className="text-lg font-bold text-slate-900">{task.title}</h3>
          <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-slate-600">
            {task.description || "No description provided."}
          </p>
        </div>

        <div className="grid gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4 text-xs sm:grid-cols-2">
          <div className="flex items-center gap-2 text-slate-600">
            <Calendar className="h-4 w-4 text-slate-400" />
            <span>
              <strong className="text-slate-700">Due Date:</strong>{" "}
              {formatDate(task.dueDate)}
            </span>
          </div>
          <div className="flex items-center gap-2 text-slate-600">
            <Clock className="h-4 w-4 text-slate-400" />
            <span>
              <strong className="text-slate-700">Created:</strong>{" "}
              {formatDate(task.createdAt)}
            </span>
          </div>
          {task.completedAt && (
            <div className="flex items-center gap-2 text-emerald-700 sm:col-span-2">
              <CheckCircle2 className="h-4 w-4" />
              <span>
                <strong>Completed on:</strong> {formatDate(task.completedAt)}
              </span>
            </div>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-4">
          <button
            type="button"
            onClick={() => {
              onToggleComplete(task);
              onClose();
            }}
            className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition ${
              completed
                ? "border border-slate-300 bg-white text-slate-700 hover:bg-slate-50"
                : "bg-emerald-600 text-white hover:bg-emerald-700"
            }`}
          >
            <CheckCircle2 className="h-4 w-4" />
            {completed ? "Reopen as Pending" : "Mark Task Completed"}
          </button>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                onClose();
                onEdit(task);
              }}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50"
            >
              <Pencil className="h-3.5 w-3.5" />
              Edit
            </button>
            <button
              type="button"
              onClick={() => {
                onClose();
                onDelete(task);
              }}
              className="inline-flex items-center gap-1.5 rounded-xl bg-rose-50 px-3.5 py-2 text-xs font-medium text-rose-700 hover:bg-rose-100"
            >
              <Trash2 className="h-3.5 w-3.5" />
              Delete
            </button>
          </div>
        </div>
      </div>
    </Modal>
  );
}
