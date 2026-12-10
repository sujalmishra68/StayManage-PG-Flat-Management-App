import type { RequestHandler } from "express";
import { checkDatabaseHealth, getApplicationHealth } from "../services/health.service.js";
import { databaseHealthResponseSchema } from "../types/health.js";
import { HttpError } from "../utils/http-error.js";
import type { HealthDatabase } from "../services/health.service.js";

export function createHealthController(database: HealthDatabase): {
  getLiveness: RequestHandler;
  getDatabaseReadiness: RequestHandler;
} {
  return {
    getLiveness: (_req, res) => {
      res.status(200).json(getApplicationHealth());
    },
    getDatabaseReadiness: async (_req, res, next) => {
      try {
        const healthy = await checkDatabaseHealth(database);
        if (!healthy) {
          next(new HttpError(503, "DATABASE_UNAVAILABLE", "The database is currently unavailable."));
          return;
        }

        res.status(200).json(
          databaseHealthResponseSchema.parse({
            status: "ok",
            checks: { database: "ok" },
          }),
        );
      } catch {
        next(new HttpError(503, "DATABASE_UNAVAILABLE", "The database is currently unavailable."));
      }
    },
  };
}
