import {
  Activity,
  ArrowUpRight,
  Building2,
  CircleHelp,
  Command,
  LayoutDashboard,
  Menu,
  Settings2,
} from "lucide-react";
import { NavLink, Outlet } from "react-router-dom";
import { Button } from "./ui/button";
import { HealthStatus } from "../features/health/health-status";
import { apiBaseUrl } from "../lib/api-client";
import { cn } from "../lib/utils";

const navigation = [
  { label: "Overview", to: "/", icon: LayoutDashboard, end: true },
  { label: "System status", to: "/status", icon: Activity, end: false },
];

export function AppShell() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <aside className="fixed inset-y-0 left-0 z-20 hidden w-64 flex-col border-r border-slate-800 bg-sidebar px-4 py-5 text-sidebar-foreground lg:flex">
        <Brand />
        <p className="mb-3 mt-10 px-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-500">
          Workspace
        </p>
        <Navigation />
        <div className="mt-auto rounded-xl border border-slate-800 bg-slate-900/70 p-3">
          <div className="flex items-center gap-2 text-xs font-medium text-slate-300">
            <span className="size-2 rounded-full bg-emerald-400" />
            Foundation environment
          </div>
          <p className="mt-2 text-xs leading-5 text-slate-500">
            Core services are being prepared. Operational modules will appear here as they are released.
          </p>
        </div>
      </aside>

      <div className="lg:pl-64">
        <header className="sticky top-0 z-10 flex h-16 items-center justify-between border-b border-border bg-white/90 px-4 backdrop-blur md:px-8">
          <div className="flex items-center gap-3">
            <div className="lg:hidden">
              <Brand compact />
            </div>
            <span className="hidden text-sm text-muted-foreground lg:inline">Workspace</span>
            <span className="hidden text-muted-foreground lg:inline">/</span>
            <span className="text-sm font-semibold">StayManage</span>
          </div>
          <div className="flex items-center gap-3">
            <div className="hidden sm:block">
              <HealthStatus />
            </div>
            <Button asChild size="sm" variant="ghost" className="hidden sm:inline-flex">
              <a href={`${apiBaseUrl}/api/docs`} target="_blank" rel="noreferrer">
                API docs <ArrowUpRight aria-hidden="true" className="size-3.5" />
              </a>
            </Button>
            <button
              aria-label="Workspace menu"
              className="inline-flex size-9 items-center justify-center rounded-full bg-primary/10 text-sm font-bold text-primary"
              type="button"
            >
              S
            </button>
          </div>
        </header>

        <div className="border-b border-border bg-white px-4 py-2 lg:hidden">
          <div className="flex items-center gap-2">
            <Menu aria-hidden="true" className="size-4 text-muted-foreground" />
            <Navigation horizontal />
          </div>
        </div>

        <main className="mx-auto max-w-7xl px-4 py-8 md:px-8 md:py-10">
          <Outlet />
        </main>

        <footer className="mx-auto flex max-w-7xl flex-col gap-2 border-t border-border px-4 py-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between md:px-8">
          <span>StayManage · Foundation workspace</span>
          <span className="flex items-center gap-1.5">
            <CircleHelp aria-hidden="true" className="size-3.5" />
            Core platform setup in progress
          </span>
        </footer>
      </div>
    </div>
  );
}

function Brand({ compact = false }: { compact?: boolean }) {
  return (
    <div className="flex items-center gap-3">
      <div className="flex size-9 items-center justify-center rounded-xl bg-primary text-white shadow-sm">
        {compact ? <Command aria-hidden="true" className="size-5" /> : <Building2 aria-hidden="true" className="size-5" />}
      </div>
      {!compact && (
        <div>
          <p className="text-sm font-bold tracking-tight text-white">StayManage</p>
          <p className="text-[11px] text-slate-500">Operations platform</p>
        </div>
      )}
    </div>
  );
}

function Navigation({ horizontal = false }: { horizontal?: boolean }) {
  return (
    <nav aria-label="Main navigation" className={cn("flex gap-1", horizontal ? "overflow-x-auto" : "flex-col")}>
      {navigation.map(({ label, to, icon: Icon, end }) => (
        <NavLink
          key={to}
          aria-label={label}
          className={({ isActive }) =>
            cn(
              "flex shrink-0 items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
              horizontal
                ? "text-muted-foreground hover:bg-muted hover:text-foreground"
                : "text-slate-400 hover:bg-slate-900 hover:text-white",
              isActive &&
                (horizontal
                  ? "bg-primary/10 text-primary"
                  : "bg-primary/15 text-white ring-1 ring-inset ring-primary/20"),
            )
          }
          end={end}
          to={to}
        >
          <Icon aria-hidden="true" className="size-4" />
          {label}
        </NavLink>
      ))}
      {!horizontal && (
        <div className="mt-1 flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-slate-500">
          <Settings2 aria-hidden="true" className="size-4" />
          Settings
          <span className="ml-auto rounded bg-slate-800 px-1.5 py-0.5 text-[10px]">Soon</span>
        </div>
      )}
    </nav>
  );
}
