import { CheckCircle2, Clock, ListTodo, Sparkles } from "lucide-react";

function StatCard({ title, value, subtitle, icon, iconBg }) {
  const Icon = icon;
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs font-medium uppercase tracking-wider text-slate-500">
            {title}
          </p>
          <p className="mt-2 text-2xl font-bold text-slate-900">{value}</p>
          <p className="mt-1 text-xs text-slate-500">{subtitle}</p>
        </div>
        <div className={`rounded-lg p-2.5 ${iconBg}`}>
          <Icon className="h-5 w-5" />
        </div>
      </div>
    </div>
  );
}

export function SummaryCards({ summary }) {
  const stats = summary || {
    total: 0,
    todo: 0,
    inProgress: 0,
    completed: 0,
    overdue: 0,
    completionRate: 0,
  };

  return (
    <div className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard
          title="Total Tasks"
          value={stats.total}
          subtitle={`${stats.completionRate}% overall completion`}
          icon={ListTodo}
          iconBg="bg-indigo-50 text-indigo-600"
        />
        <StatCard
          title="To Do"
          value={stats.todo}
          subtitle={
            stats.overdue > 0
              ? `${stats.overdue} overdue task(s)`
              : "Backlog ready to start"
          }
          icon={Clock}
          iconBg={
            stats.overdue > 0
              ? "bg-rose-50 text-rose-600"
              : "bg-slate-100 text-slate-600"
          }
        />
        <StatCard
          title="In Progress"
          value={stats.inProgress}
          subtitle="Currently active"
          icon={Sparkles}
          iconBg="bg-amber-50 text-amber-600"
        />
        <StatCard
          title="Completed"
          value={stats.completed}
          subtitle="Finished & archived"
          icon={CheckCircle2}
          iconBg="bg-emerald-50 text-emerald-600"
        />
      </div>

      {/* Progress bar */}
      <div className="rounded-xl border border-slate-200 bg-white px-5 py-3.5 shadow-xs">
        <div className="flex items-center justify-between text-xs font-medium text-slate-600">
          <span>Workspace Progress</span>
          <span className="font-semibold text-slate-900">
            {stats.completionRate}% ({stats.completed} / {stats.total} completed)
          </span>
        </div>
        <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-slate-100">
          <div
            className="h-full rounded-full bg-indigo-600 transition-all duration-300"
            style={{ width: `${stats.completionRate}%` }}
          />
        </div>
      </div>
    </div>
  );
}
