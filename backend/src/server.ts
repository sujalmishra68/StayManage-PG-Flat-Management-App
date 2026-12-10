import { createServer } from "node:http";
import { createApp } from "./app.js";
import { env } from "./config/env.js";
import { logger } from "./config/logger.js";
import { prisma } from "./config/prisma.js";

const app = createApp({ database: prisma });
const server = createServer(app);

async function startServer(): Promise<void> {
  try {
    await prisma.$connect();
    server.listen(env.PORT, () => {
      logger.info({ port: env.PORT }, "StayManage API is listening");
    });
  } catch (error) {
    logger.fatal({ err: error }, "StayManage API failed to initialize");
    await prisma.$disconnect();
    process.exitCode = 1;
  }
}

async function shutDown(signal: string): Promise<void> {
  logger.info({ signal }, "Shutting down StayManage API");
  server.close(async (error) => {
    if (error) {
      logger.error({ err: error }, "HTTP server shutdown failed");
      process.exitCode = 1;
    }
    await prisma.$disconnect();
  });
}

process.once("SIGINT", () => void shutDown("SIGINT"));
process.once("SIGTERM", () => void shutDown("SIGTERM"));

void startServer();
