import { ArrowRight, Boxes, CircleCheck, Layers3, ShieldCheck, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import { apiBaseUrl } from "../lib/api-client";
import { Button } from "../components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../components/ui/card";
import { HealthStatus } from "../features/health/health-status";

const foundations = [
  { label: "API service", detail: "Versioned Express foundation", icon: Layers3, complete: true },
  { label: "Database", detail: "PostgreSQL connected with Prisma", icon: Boxes, complete: true },
  { label: "Security baseline", detail: "Helmet, CORS and validated config", icon: ShieldCheck, complete: true },
];

export function DashboardPage() {
  return (
    <div className="space-y-8">
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950 px-6 py-8 text-white shadow-xl shadow-slate-900/10 sm:px-9 sm:py-10">
        <div className="absolute -right-12 -top-20 size-72 rounded-full bg-indigo-500/10 blur-3xl" />
        <div className="relative max-w-2xl">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-medium text-indigo-100">
            <Sparkles aria-hidden="true" className="size-3.5" />
            Your workspace foundation
          </div>
          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">A clearer way to manage stays.</h1>
          <p className="mt-4 max-w-xl text-sm leading-6 text-slate-300 sm:text-base">
            The StayManage platform is taking shape. Your core application and database services are ready for the next stage.
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-4">
            <Button asChild className="bg-white text-slate-950 hover:bg-slate-100">
              <Link to="/status">
                View system status <ArrowRight aria-hidden="true" className="size-4" />
              </Link>
            </Button>
            <span className="inline-flex items-center gap-2 text-sm text-slate-300">
              <CircleCheck aria-hidden="true" className="size-4 text-emerald-400" />
              Foundation services online
            </span>
          </div>
        </div>
      </section>

      <section aria-label="Service overview" className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        <Card className="sm:col-span-2 xl:col-span-1">
          <CardHeader className="flex-row items-start justify-between">
            <div>
              <CardDescription>API connection</CardDescription>
              <CardTitle className="mt-2 text-xl">Service health</CardTitle>
            </div>
            <div className="flex size-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700">
              <CircleCheck aria-hidden="true" className="size-5" />
            </div>
          </CardHeader>
          <CardContent>
            <HealthStatus />
            <p className="mt-3 text-xs leading-5 text-muted-foreground">
              Live status is checked against the versioned API.
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardDescription>Platform readiness</CardDescription>
            <CardTitle className="mt-2 text-xl">Core foundation</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-end gap-2">
              <span className="text-3xl font-semibold tracking-tight">3</span>
              <span className="pb-1 text-sm text-muted-foreground">services configured</span>
            </div>
            <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-muted">
              <div className="h-full w-3/4 rounded-full bg-primary" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardDescription>Workspace activity</CardDescription>
            <CardTitle className="mt-2 text-xl">Ready for setup</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm leading-6 text-muted-foreground">
              Operational features will be introduced in upcoming milestones.
            </p>
            <p className="mt-3 text-xs text-muted-foreground">No business data has been added.</p>
          </CardContent>
        </Card>
      </section>

      <section className="grid gap-6 xl:grid-cols-[1.4fr_0.8fr]">
        <Card>
          <CardHeader>
            <CardTitle>Foundation checklist</CardTitle>
            <CardDescription>The application services configured for this workspace.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-1">
            {foundations.map(({ label, detail, icon: Icon, complete }) => (
              <div
                key={label}
                className="flex items-center gap-4 rounded-xl px-2 py-3 transition-colors hover:bg-muted/60"
              >
                <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-muted text-muted-foreground">
                  <Icon aria-hidden="true" className="size-5" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium">{label}</p>
                  <p className="mt-1 text-xs text-muted-foreground">{detail}</p>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-medium text-emerald-700">
                  <CircleCheck aria-hidden="true" className="size-3.5" />
                  {complete ? "Ready" : "Pending"}
                </span>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card className="bg-indigo-50/60">
          <CardHeader>
            <div className="mb-2 flex size-10 items-center justify-center rounded-xl bg-white text-primary shadow-sm">
              <Sparkles aria-hidden="true" className="size-5" />
            </div>
            <CardTitle>Built to grow with you</CardTitle>
            <CardDescription>
              This workspace is a stable starting point. New capabilities will be introduced step by step.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button asChild variant="outline" className="bg-white">
              <a href={`${apiBaseUrl}/api/docs`} target="_blank" rel="noreferrer">
                Explore API docs <ArrowRight aria-hidden="true" className="size-4" />
              </a>
            </Button>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
