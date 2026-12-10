import { z } from "zod";

export const healthResponseSchema = z.object({
  status: z.literal("ok"),
  service: z.literal("staymanage-api"),
  timestamp: z.iso.datetime(),
});

export const databaseHealthResponseSchema = z.object({
  status: z.enum(["ok", "error"]),
  checks: z.object({
    database: z.enum(["ok", "error"]),
  }),
});

export type HealthResponse = z.infer<typeof healthResponseSchema>;
