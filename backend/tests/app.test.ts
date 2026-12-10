import { afterAll, beforeAll, describe, expect, it } from "vitest";
import request from "supertest";
import { createApp } from "../src/app.js";
import { prisma } from "../src/config/prisma.js";
import type { HealthDatabase } from "../src/services/health.service.js";
import { databaseHealthResponseSchema, healthResponseSchema } from "../src/types/health.js";

const app = createApp({ database: prisma });

beforeAll(async () => {
  await prisma.$connect();
});

afterAll(async () => {
  await prisma.$disconnect();
});

describe("StayManage API foundation", () => {
  it("initializes the Express application and returns a validated liveness response", async () => {
    const response = await request(app).get("/api/v1/health").expect(200);

    expect(healthResponseSchema.safeParse(response.body).success).toBe(true);
    expect(response.body.service).toBe("staymanage-api");
  });

  it("checks PostgreSQL through Prisma and returns a validated readiness response", async () => {
    const response = await request(app).get("/api/v1/health/database").expect(200);

    expect(databaseHealthResponseSchema.safeParse(response.body).success).toBe(true);
    expect(response.body.checks.database).toBe("ok");
  });

  it("uses centralized error handling for unknown routes", async () => {
    const response = await request(app).get("/api/v1/unknown").expect(404);

    expect(response.body.error).toMatchObject({
      code: "NOT_FOUND",
      message: "The requested resource was not found.",
    });
    expect(response.body.error.requestId).toBeTruthy();
  });

  it("returns a safe unavailable response if the database check fails", async () => {
    const unavailableDatabase: HealthDatabase = {
      $queryRaw: async <T = unknown>(): Promise<T> => {
        throw new Error("database credentials or connection details must not be returned");
      },
    };
    const isolatedApp = createApp({ database: unavailableDatabase });
    const response = await request(isolatedApp).get("/api/v1/health/database").expect(503);

    expect(response.body.error).toMatchObject({
      code: "DATABASE_UNAVAILABLE",
      message: "The database is currently unavailable.",
    });
    expect(JSON.stringify(response.body)).not.toContain("credentials");
  });

  it("serves OpenAPI documentation and Helmet security headers", async () => {
    const response = await request(app).get("/api/openapi.json").expect(200);

    expect(response.body.openapi).toBe("3.0.3");
    expect(response.headers["x-content-type-options"]).toBe("nosniff");
  });
});
