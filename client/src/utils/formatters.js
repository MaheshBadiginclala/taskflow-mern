export function formatDate(dateInput) {
  if (!dateInput) return "No due date";
  return new Date(dateInput).toLocaleDateString(undefined, {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export function toInputDate(dateInput) {
  if (!dateInput) return "";
  return new Date(dateInput).toISOString().slice(0, 10);
}

export function isOverdue(task) {
  if (!task?.dueDate || task.status === "completed") return false;
  const due = new Date(task.dueDate);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return due < today;
}
