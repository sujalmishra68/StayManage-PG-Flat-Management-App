export const openApiDocument = {
  openapi: "3.0.3",
  info: {
    title: "StayManage API",
    version: "1.0.0",
    description: "Foundation API for StayManage.",
  },
  servers: [{ url: "/api/v1" }],
  paths: {
    "/health": {
      get: {
        summary: "Check API liveness",
        responses: {
          "200": {
            description: "The API is running.",
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  required: ["status", "service", "timestamp"],
                  properties: {
                    status: { type: "string", enum: ["ok"] },
                    service: { type: "string", enum: ["staymanage-api"] },
                    timestamp: { type: "string", format: "date-time" },
                  },
                },
              },
            },
          },
        },
      },
    },
    "/health/database": {
      get: {
        summary: "Check PostgreSQL readiness",
        responses: {
          "200": { description: "The database is ready." },
          "503": { description: "The database is unavailable." },
        },
      },
    },
  },
} as const;
