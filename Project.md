# StayManage Project

## Purpose and milestone scope

StayManage is a commercial multi-tenant PG/hostel management SaaS platform. Milestone 1 provides only the technical foundation: a React application shell, versioned Express API, PostgreSQL connection, Prisma migration workflow, health endpoints, and local development/validation setup.

No authentication, organization membership workflows, property/room/tenant operations, payments, or billing modules are implemented in this milestone.

## Architecture

```text
React + TypeScript + Vite
  ├─ React Router application shell
  ├─ Tailwind CSS v4 and shadcn/ui-compatible primitives
  └─ Centralized API client
       │ /api requests (Vite proxy in development)
       ▼
Node.js + Express 5 + TypeScript
  ├─ Helmet, CORS, Pino HTTP logging
  ├─ /api/v1 routes, health controllers/services
  ├─ Zod environment and response validation
  └─ Prisma Client
       ▼
PostgreSQL database `staymanage`
  └─ public.system_settings (initial Prisma-managed table)
```

The Vite development proxy uses `BACKEND_PORT`, then `PORT` from the process/root `.env`, then port 3000. Production frontends use `VITE_API_BASE_URL`.

## Database and migration model

- PostgreSQL is the persistence provider; Prisma ORM and Prisma Migrate manage application schema changes.
- `backend/prisma/schema.prisma` defines the initial `SystemSetting` model mapped to `public.system_settings`.
- Initial migration: `20261210215500_init`. It creates `system_settings` and a unique index on `key`.
- The existing database is `staymanage`; the migration is applied and verified with `prisma migrate status`.
- The existing `staymanage.flyway_schema_history` table was observed in the separate `staymanage` schema and left untouched. Prisma uses the configured `public` schema.
- Migration deployment uses `prisma migrate deploy`. Do not use database reset or `db push` as a migration substitute.

## Backend services and API

- Express app initialization is separate from the server entry point to support isolated tests.
- `GET /api/v1/health` provides an API liveness check.
- `GET /api/v1/health/database` executes a read-only Prisma query and reports database readiness.
- `/api/openapi.json` serves the OpenAPI definition and `/api/docs` hosts Swagger UI.
- Central middleware returns JSON 404/4xx/5xx errors with request IDs.
- Helmet sets security headers; CORS permits the configured `CORS_ORIGIN`; Pino HTTP logs request method, path without query string, status, and timing.
- Zod validates backend environment configuration and API health response shapes.

## Frontend

- React, TypeScript, Vite, React Router, Tailwind CSS, and shadcn/ui-compatible Button/Card primitives.
- The overview is a non-operational placeholder, not a business dashboard.
- The system status view displays API and PostgreSQL readiness; the centralized API client uses `VITE_API_BASE_URL` or the development proxy.
- There are no login, registration, or business workflows.

## Environment and secret handling

The root `.env` is local and ignored by Git. It contains runtime settings including `DATABASE_URL`; credential values must never be committed, logged, or exposed through `VITE_` variables. Environment variables already supplied by the process take precedence over `.env`. See [README.md](./README.md) for variable meanings and startup instructions.

## Multi-tenant roadmap boundary

The product is intended to become multi-tenant, but Milestone 1 contains no tenant data or authorization layer. Future tenant-owned queries must enforce organization scope on the server. This milestone does not claim tenant isolation or authentication security.
