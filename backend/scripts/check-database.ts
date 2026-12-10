import { PrismaClient } from "@prisma/client";
import { databaseUrlSource, env } from "../src/config/env.js";

const prisma = new PrismaClient();

function redactDatabaseUrl(message: string): string {
  return message.replace(/postgres(?:ql)?:\/\/[^\s"'`]+/gi, "postgresql://[REDACTED]");
}

try {
  const [result] = await prisma.$queryRaw<Array<{ database: string; version: string }>>`
    SELECT current_database() AS database, current_setting('server_version') AS version
  `;

  if (!result || result.database !== "staymanage") {
    throw new Error("The configured Prisma connection did not reach the staymanage database.");
  }

  console.log(
    `Prisma connection successful: database=${result.database}, PostgreSQL=${result.version}, configuration=${databaseUrlSource}`,
  );
} catch (error) {
  const message = error instanceof Error ? error.message : "Unknown Prisma connection error";
  console.error(`Prisma connection check failed: ${redactDatabaseUrl(message)}`);
  process.exitCode = 1;
} finally {
  await prisma.$disconnect();
}
