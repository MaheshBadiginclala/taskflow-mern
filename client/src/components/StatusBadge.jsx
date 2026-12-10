const BADGE_STYLES = {
  pending: "bg-slate-100 text-slate-700 ring-slate-500/20",
  in_progress: "bg-sky-50 text-sky-700 ring-sky-600/20",
  completed: "bg-emerald-50 text-emerald-700 ring-emerald-600/20",
  high: "bg-rose-50 text-rose-700 ring-rose-600/20",
  medium: "bg-amber-50 text-amber-700 ring-amber-600/20",
  low: "bg-slate-100 text-slate-600 ring-slate-500/20",
};

const LABELS = {
  pending: "Pending",
  in_progress: "In Progress",
  completed: "Completed",
  high: "High",
  medium: "Medium",
  low: "Low",
};

export function StatusBadge({ value }) {
  const style =
    BADGE_STYLES[value] || "bg-slate-100 text-slate-700 ring-slate-500/20";
  const label = LABELS[value] || value;

  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ring-1 ring-inset ${style}`}
    >
      {label}
    </span>
  );
}
