import { Activity, CircleAlert, LoaderCircle } from "lucide-react";
import { useEffect, useState } from "react";
import { getApiHealth } from "./health-api";

type HealthState =
  | { status: "loading" }
  | { status: "healthy"; checkedAt: string }
  | { status: "unavailable"; message: string };

export function HealthStatus() {
  const [health, setHealth] = useState<HealthState>({ status: "loading" });

  useEffect(() => {
    const controller = new AbortController();
    getApiHealth(controller.signal)
      .then((result) => setHealth({ status: "healthy", checkedAt: result.timestamp }))
      .catch((error: unknown) => {
        if (!controller.signal.aborted) {
          setHealth({
            status: "unavailable",
            message: error instanceof Error ? error.message : "The API could not be reached.",
          });
        }
      });

    return () => controller.abort();
  }, []);

  if (health.status === "loading") {
    return (
      <span className="inline-flex items-center gap-2 text-sm text-muted-foreground" role="status">
        <LoaderCircle aria-hidden="true" className="size-4 animate-spin" />
        Checking API
      </span>
    );
  }

  if (health.status === "unavailable") {
    return (
      <span className="inline-flex items-center gap-2 text-sm text-destructive" role="status" title={health.message}>
        <CircleAlert aria-hidden="true" className="size-4" />
        API unavailable
      </span>
    );
  }

  return (
    <span
      className="inline-flex items-center gap-2 text-sm font-medium text-emerald-700"
      role="status"
      title={`Last checked ${new Date(health.checkedAt).toLocaleTimeString()}`}
    >
      <Activity aria-hidden="true" className="size-4" />
      API operational
    </span>
  );
}
