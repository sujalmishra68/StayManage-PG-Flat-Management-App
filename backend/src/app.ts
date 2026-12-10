import cors from "cors";
import express from "express";
import helmet from "helmet";
import { pinoHttp } from "pino-http";
import swaggerUi from "swagger-ui-express";
import type { IncomingMessage, ServerResponse } from "node:http";
import { env } from "./config/env.js";
import { logger } from "./config/logger.js";
import { errorHandler } from "./middleware/error-handler.js";
import { notFoundHandler } from "./middleware/not-found.js";
import { openApiDocument } from "./openapi.js";
import { createApiRouter } from "./routes/api.routes.js";
import type { HealthDatabase } from "./services/health.service.js";

export interface AppDependencies {
  database: HealthDatabase;
}

export function createApp(dependencies: AppDependencies): express.Express {
  const app = express();

  app.disable("x-powered-by");
  app.use(helmet());
  app.use(
    cors({
      origin: env.CORS_ORIGIN,
      credentials: false,
    }),
  );
  app.use(express.json({ limit: "32kb" }));
  app.use(
    pinoHttp({
      logger,
      serializers: {
        req(request: IncomingMessage) {
          return {
            id: request.id,
            method: request.method,
            path: request.url?.split("?")[0],
          };
        },
        res(response: ServerResponse) {
          return { statusCode: response.statusCode };
        },
      },
    }),
  );

  app.get("/api/openapi.json", (_req, res) => res.json(openApiDocument));
  app.use("/api/docs", swaggerUi.serve, swaggerUi.setup(openApiDocument));
  app.use("/api/v1", createApiRouter(dependencies.database));
  app.use(notFoundHandler);
  app.use(errorHandler);

  return app;
}
