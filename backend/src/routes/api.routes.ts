import { Router } from "express";
import type { HealthDatabase } from "../services/health.service.js";
import { createHealthRouter } from "./health.routes.js";

export function createApiRouter(database: HealthDatabase): Router {
  const router = Router();
  router.use("/health", createHealthRouter(database));
  return router;
}
