import type { ReactNode } from "react";
import { Activity, ArrowLeft, Database, Server } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "../components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../components/ui/card";
import { DatabaseHealthStatus } from "../features/health/database-health-status";
import { HealthStatus } from "../features/health/health-status";

export function StatusPage() {
  return (
    <div className="mx-auto max-w-4xl space-y-7">
      <div>
        <Button asChild variant="ghost" size="sm" className="-ml-3 mb-4">
          <Link to="/">
            <ArrowLeft aria-hidden="true" className="size-4" />
            Back to overview
          </Link>
        </Button>
        <p className="text-sm font-medium text-primary">Platform</p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight">System status</h1>
        <p className="mt-2 text-muted-foreground">A live view of the StayManage foundation services.</p>
      </div>

      <Card>
        <CardHeader className="flex-row items-center justify-between">
          <div>
            <CardTitle>Service availability</CardTitle>
            <CardDescription className="mt-1">Status is refreshed when this page loads.</CardDescription>
          </div>
          <Activity aria-hidden="true" className="size-5 text-primary" />
        </CardHeader>
        <CardContent className="space-y-3">
          <StatusRow icon={Server} label="StayManage API" detail="Express · API v1">
            <HealthStatus />
          </StatusRow>
          <StatusRow icon={Database} label="PostgreSQL" detail="Database readiness endpoint">
            <DatabaseHealthStatus />
          </StatusRow>
        </CardContent>
      </Card>
    </div>
  );
}

function StatusRow({
  icon: Icon,
  label,
  detail,
  children,
}: {
  icon: typeof Server;
  label: string;
  detail: string;
  children: ReactNode;
}) {
  return (
    <div className="flex flex-col gap-3 rounded-xl border border-border p-4 sm:flex-row sm:items-center">
      <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-muted text-muted-foreground">
        <Icon aria-hidden="true" className="size-5" />
      </div>
      <div className="flex-1">
        <p className="text-sm font-medium">{label}</p>
        <p className="mt-1 text-xs text-muted-foreground">{detail}</p>
      </div>
      {children}
    </div>
  );
}
