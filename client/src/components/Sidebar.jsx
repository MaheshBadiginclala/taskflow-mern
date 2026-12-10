import {
  Activity,
  CheckSquare,
  FolderKanban,
  LayoutDashboard,
  PlusCircle,
  Search,
} from "lucide-react";

const NAV_ITEMS = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { id: "manage", label: "Manage Tasks", icon: FolderKanban },
  { id: "search", label: "Search & Filter", icon: Search },
];

export function Sidebar({
  activeNav,
  onSelectNav,
  onOpenAddTask,
  isHealthy,
}) {
  return (
    <aside className="flex w-full shrink-0 flex-col justify-between border-b border-slate-200 bg-white lg:min-h-screen lg:w-60 lg:border-r lg:border-b-0">
      <div>
        {/* Brand */}
        <div className="flex items-center gap-2.5 border-b border-slate-100 px-5 py-4">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-violet-600 text-white shadow-xs">
            <CheckSquare className="h-4.5 w-4.5" />
          </div>
          <div>
            <span className="text-base font-bold tracking-tight text-slate-900">
              TaskFlow
            </span>
            <p className="text-[11px] text-slate-400">MERN Task Manager</p>
          </div>
        </div>

        {/* Nav Links */}
        <nav className="flex gap-1 overflow-x-auto p-3 lg:flex-col">
          {NAV_ITEMS.map(({ id, label, icon }) => {
            const Icon = icon;
            const active = activeNav === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => onSelectNav(id)}
                className={`flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium whitespace-nowrap transition ${
                  active
                    ? "bg-violet-50 text-violet-700"
                    : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                }`}
              >
                <Icon
                  className={`h-4 w-4 ${
                    active ? "text-violet-600" : "text-slate-400"
                  }`}
                />
                {label}
              </button>
            );
          })}

          <button
            type="button"
            onClick={onOpenAddTask}
            className="flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium whitespace-nowrap text-slate-600 transition hover:bg-violet-50 hover:text-violet-700"
          >
            <PlusCircle className="h-4 w-4 text-violet-500" />
            Add Task
          </button>
        </nav>
      </div>

      {/* Bottom Connection Status */}
      <div className="hidden border-t border-slate-100 p-4 lg:block">
        <div
          className={`flex items-center gap-2 rounded-xl px-3 py-2 text-xs font-medium ${
            isHealthy
              ? "bg-emerald-50 text-emerald-700"
              : "bg-rose-50 text-rose-700"
          }`}
        >
          <Activity className="h-3.5 w-3.5 shrink-0" />
          <span>{isHealthy ? "MongoDB Connected" : "API Offline"}</span>
        </div>
      </div>
    </aside>
  );
}
