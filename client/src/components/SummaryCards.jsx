import { AlertCircle, CheckCircle2, Clock, ListTodo } from "lucide-react";

function StatCard({ title, value, subtitle, icon, iconBg, onClick }) {
  const Icon = icon;
  return (
    <button
      type="button"
      onClick={onClick}
      className="w-full rounded-2xl border border-slate-200 bg-white p-5 text-left shadow-2xs transition hover:border-violet-300 hover:shadow-sm"
    >
      <div className="flex items-start gap-3.5">
        <div className={`rounded-xl p-2.5 ${iconBg}`}>
          <Icon className="h-5 w-5" />
        </div>
        <div className="min-w-0 flex-1">
          <p className="text-xs font-medium text-slate-500">{title}</p>
          <p className="mt-1 text-2xl font-bold text-slate-900">{value}</p>
        </div>
      </div>
      <p className="mt-3 border-t border-slate-100 pt-2.5 text-xs text-slate-500">
        {subtitle}
      </p>
    </button>
  );
}

export function SummaryCards({ summary, onQuickFilter }) {
  const stats = summary || {
    total: 0,
    pending: 0,
    pendingOnly: 0,
    inProgress: 0,
    completed: 0,
    overdue: 0,
    completionRate: 0,
  };

  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      <StatCard
        title="Total Tasks"
        value={stats.total}
        subtitle="Across all statuses"
        icon={ListTodo}
        iconBg="bg-violet-50 text-violet-600"
        onClick={() => onQuickFilter?.("all")}
      />
      <StatCard
        title="Pending Tasks"
        value={stats.pending}
        subtitle={`${stats.pendingOnly} pending · ${stats.inProgress} in progress`}
        icon={Clock}
        iconBg="bg-sky-50 text-sky-600"
        onClick={() => onQuickFilter?.("pending")}
      />
      <StatCard
        title="Completed Tasks"
        value={stats.completed}
        subtitle={`${stats.completionRate}% completion rate`}
        icon={CheckCircle2}
        iconBg="bg-emerald-50 text-emerald-600"
        onClick={() => onQuickFilter?.("completed")}
      />
      <StatCard
        title="Overdue Tasks"
        value={stats.overdue}
        subtitle={
          stats.overdue > 0 ? "Requires attention" : "No overdue tasks"
        }
        icon={AlertCircle}
        iconBg={
          stats.overdue > 0
            ? "bg-rose-50 text-rose-600"
            : "bg-amber-50 text-amber-600"
        }
        onClick={() => onQuickFilter?.("overdue")}
      />
    </div>
  );
}
