import { ArrowUpDown, RotateCcw, Search, SlidersHorizontal } from "lucide-react";

const STATUS_PILLS = [
  { id: "all", label: "All Tasks" },
  { id: "pending", label: "Pending" },
  { id: "in_progress", label: "In Progress" },
  { id: "completed", label: "Completed" },
  { id: "overdue", label: "Overdue" },
];

export function SearchFilterBar({
  filters,
  onFilterChange,
  onReset,
  expanded = false,
}) {
  const hasActiveFilters =
    filters.search !== "" ||
    filters.status !== "all" ||
    filters.priority !== "all" ||
    filters.sort !== "newest";

  return (
    <section className="space-y-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-2xs">
      {/* Top Row: Pill Search Input + Priority & Sort */}
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-4 top-3 h-4 w-4 text-sky-600" />
          <input
            type="text"
            value={filters.search}
            onChange={(e) => onFilterChange({ search: e.target.value })}
            placeholder="Search tasks by title..."
            className="w-full rounded-full border border-sky-100 bg-sky-50/60 py-2.5 pr-4 pl-11 text-sm text-slate-800 placeholder:text-slate-400 focus:border-violet-400 focus:bg-white focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <div className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700">
            <SlidersHorizontal className="h-3.5 w-3.5 text-slate-400" />
            <span className="text-slate-500">Priority:</span>
            <select
              value={filters.priority}
              onChange={(e) => onFilterChange({ priority: e.target.value })}
              aria-label="Filter by Priority"
              className="bg-transparent font-semibold text-slate-800 focus:outline-none"
            >
              <option value="all">All</option>
              <option value="high">High</option>
              <option value="medium">Medium</option>
              <option value="low">Low</option>
            </select>
          </div>

          <div className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700">
            <ArrowUpDown className="h-3.5 w-3.5 text-slate-400" />
            <span className="text-slate-500">Sort:</span>
            <select
              value={filters.sort}
              onChange={(e) => onFilterChange({ sort: e.target.value })}
              aria-label="Sort tasks"
              className="bg-transparent font-semibold text-slate-800 focus:outline-none"
            >
              <option value="newest">Newest</option>
              <option value="dueDate">Due Date</option>
              <option value="priority">Priority</option>
            </select>
          </div>

          {hasActiveFilters && (
            <button
              type="button"
              onClick={onReset}
              className="inline-flex items-center gap-1 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-medium text-slate-600 hover:bg-slate-100"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset
            </button>
          )}
        </div>
      </div>

      {/* Filter Pills Row (Pending, Completed, Priority quick view) */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-3">
        <div className="flex flex-wrap items-center gap-2">
          <span className="mr-1 text-xs font-semibold text-slate-500">
            Filter:
          </span>
          {STATUS_PILLS.map((pill) => {
            const active = filters.status === pill.id;
            return (
              <button
                key={pill.id}
                type="button"
                onClick={() => onFilterChange({ status: pill.id })}
                className={`rounded-full px-3 py-1 text-xs font-medium transition ${
                  active
                    ? "bg-violet-600 text-white shadow-2xs"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                }`}
              >
                {pill.label}
              </button>
            );
          })}
        </div>

        {expanded && (
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="mr-1 text-xs font-semibold text-slate-500">
              Priority:
            </span>
            {["all", "high", "medium", "low"].map((level) => {
              const active = filters.priority === level;
              return (
                <button
                  key={level}
                  type="button"
                  onClick={() => onFilterChange({ priority: level })}
                  className={`rounded-full px-2.5 py-1 text-xs font-medium capitalize transition ${
                    active
                      ? "bg-sky-600 text-white"
                      : "bg-sky-50 text-sky-700 hover:bg-sky-100"
                  }`}
                >
                  {level === "all" ? "Any Priority" : level}
                </button>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
