import { existsSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import dotenv from "dotenv";
import { z } from "zod";

const rootEnvPath = resolve(dirname(fileURLToPath(import.meta.url)), "../../../.env");
const databaseUrlWasSetBeforeDotenv = process.env.DATABASE_URL !== undefined;
const dotenvResult = dotenv.config({ path: rootEnvPath });

if (!existsSync(rootEnvPath) && process.env.NODE_ENV !== "production") {
  throw new Error(`Required environment file not found: ${rootEnvPath}`);
}

if (dotenvResult.error && !databaseUrlWasSetBeforeDotenv && process.env.NODE_ENV !== "production") {
  throw new Error(`Unable to load environment file: ${rootEnvPath}`);
}

const envSchema = z.object({
  NODE_ENV: z.enum(["development", "test", "production"]).default("development"),
  PORT: z.coerce.number().int().min(1).max(65535).default(3000),
  DATABASE_URL: z
    .string()
    .url()
    .refine((value) => ["postgres:", "postgresql:"].includes(new URL(value).protocol), {
      message: "DATABASE_URL must use the PostgreSQL protocol",
    }),
  CORS_ORIGIN: z.string().url().default("http://localhost:5173"),
  LOG_LEVEL: z.enum(["fatal", "error", "warn", "info", "debug", "trace", "silent"]).default("info"),
});

const parsedEnv = envSchema.safeParse(process.env);

if (!parsedEnv.success) {
  const invalidKeys = parsedEnv.error.issues
    .map((issue) => issue.path.join("."))
    .filter(Boolean)
    .join(", ");
  throw new Error(`Invalid environment configuration. Check: ${invalidKeys || "environment variables"}`);
}

export const env = parsedEnv.data;
export const databaseUrlSource = databaseUrlWasSetBeforeDotenv ? "process environment" : ".env";
