import pino from "pino";
import { env } from "./env.js";

export const logger = pino({
  level: process.env.VITEST ? "silent" : env.LOG_LEVEL,
  redact: {
    paths: [
      "req.headers.authorization",
      "req.headers.cookie",
      "res.headers.set-cookie",
      "password",
      "token",
      "DATABASE_URL",
    ],
    censor: "[REDACTED]",
  },
});
