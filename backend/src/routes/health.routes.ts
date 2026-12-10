import { Router } from "express";
import { createHealthController } from "../controllers/health.controller.js";
import type { HealthDatabase } from "../services/health.service.js";

export function createHealthRouter(database: HealthDatabase): Router {
  const router = Router();
  const controller = createHealthController(database);

  router.get("/", controller.getLiveness);
  router.get("/database", controller.getDatabaseReadiness);

  return router;
}
