import { healthResponseSchema } from "../types/health.js";

export interface HealthDatabase {
  $queryRaw<T = unknown>(query: TemplateStringsArray, ...values: unknown[]): Promise<T>;
}

export function getApplicationHealth() {
  return healthResponseSchema.parse({
    status: "ok",
    service: "staymanage-api",
    timestamp: new Date().toISOString(),
  });
}

export async function checkDatabaseHealth(database: HealthDatabase): Promise<boolean> {
  const result = await database.$queryRaw<Array<{ ok: number }>>`SELECT 1 AS ok`;
  return result.length === 1 && result[0]?.ok === 1;
}
