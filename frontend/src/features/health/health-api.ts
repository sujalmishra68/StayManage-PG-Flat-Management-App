import { getJson } from "../../lib/api-client";

export interface ApiHealth {
  status: "ok";
  service: "staymanage-api";
  timestamp: string;
}

export interface DatabaseHealth {
  status: "ok";
  checks: {
    database: "ok";
  };
}

export function getApiHealth(signal?: AbortSignal): Promise<ApiHealth> {
  return getJson<ApiHealth>("/api/v1/health", signal);
}

export function getDatabaseHealth(signal?: AbortSignal): Promise<DatabaseHealth> {
  return getJson<DatabaseHealth>("/api/v1/health/database", signal);
}
