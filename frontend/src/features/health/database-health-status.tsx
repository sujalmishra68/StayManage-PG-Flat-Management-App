import { CircleAlert, CircleCheck, LoaderCircle } from "lucide-react";
import { useEffect, useState } from "react";
import { getDatabaseHealth } from "./health-api";

type DatabaseState = "loading" | "healthy" | "unavailable";

export function DatabaseHealthStatus() {
  const [state, setState] = useState<DatabaseState>("loading");

  useEffect(() => {
    const controller = new AbortController();
    getDatabaseHealth(controller.signal)
      .then(() => setState("healthy"))
      .catch(() => {
        if (!controller.signal.aborted) {
          setState("unavailable");
        }
      });

    return () => controller.abort();
  }, []);

  if (state === "loading") {
    return (
      <span className="inline-flex items-center gap-2 text-sm text-muted-foreground" role="status">
        <LoaderCircle aria-hidden="true" className="size-4 animate-spin" />
        Checking database
      </span>
    );
  }

  if (state === "unavailable") {
    return (
      <span className="inline-flex items-center gap-2 text-sm text-destructive" role="status">
        <CircleAlert aria-hidden="true" className="size-4" />
        Database unavailable
      </span>
    );
  }

  return (
    <span className="inline-flex items-center gap-2 text-sm font-medium text-emerald-700" role="status">
      <CircleCheck aria-hidden="true" className="size-4" />
      Database operational
    </span>
  );
}
