# StayManage

StayManage is a multi-tenant PG/hostel management SaaS foundation. This milestone establishes the web application, Express API, PostgreSQL connection, Prisma migration workflow, and health monitoring. Authentication and property/tenant operations are intentionally out of scope.

## Technology

- **Frontend:** React, TypeScript, Vite, Tailwind CSS, shadcn/ui-compatible components, React Router
- **Backend:** Node.js, Express 5, TypeScript, Prisma ORM, PostgreSQL
- **Foundation security:** Helmet, origin-restricted CORS, Zod environment validation, Pino request logging

## Prerequisites

- Node.js 22.12 or newer
- npm 10 or newer
- PostgreSQL with an existing `staymanage` database and a role permitted to connect and create objects in the configured schema

The project does not create, reset, or delete the database. Configure credentials only in the local, ignored `.env` file.

## Local setup

From the project root:

1. If `.env` does not already exist, copy `.env.example` to `.env`. Do not replace an existing `.env`.
2. Set `DATABASE_URL` to the connection URL for the existing `staymanage` database. URL-encode reserved characters in the password. Never commit `.env` or paste credentials into logs.
3. Install dependencies:

   ```sh
   npm install
   ```

4. Generate the Prisma Client and check/apply committed migrations:

   ```sh
   npm run prisma:generate --workspace @staymanage/backend
   npm run prisma:status --workspace @staymanage/backend
   npm run prisma:migrate --workspace @staymanage/backend
   ```

   `prisma:migrate` uses `prisma migrate deploy`; it does not reset the database or use `db push`.

The root `.env` is loaded by the backend environment validator and by the Prisma CLI scripts. Environment variables already present in the process take precedence over values in `.env`.

## Run locally

Start the backend and frontend in separate terminals from the project root:

```sh
npm run dev:backend
npm run dev:frontend
```

The backend listens on `PORT` (3000 by default; the local `.env` may choose another port). The Vite development proxy reads this port from the root environment and forwards `/api` requests to the backend. The frontend is served at `http://localhost:5173`.

For a deployed frontend, set `VITE_API_BASE_URL` in the frontend build environment to the backend origin, for example `https://api.example.com`. Do not put database credentials in frontend variables; Vite variables are public to browser clients.

## Environment variables

| Variable | Used by | Default / example | Purpose |
|---|---|---|---|
| `NODE_ENV` | Backend | `development` | Runtime mode |
| `PORT` | Backend, Vite development proxy | `3000` | Express listening port and local proxy target |
| `DATABASE_URL` | Backend, Prisma | `postgresql://.../staymanage?schema=public` | PostgreSQL connection URL; keep secret |
| `CORS_ORIGIN` | Backend | `http://localhost:5173` | Permitted browser origin |
| `LOG_LEVEL` | Backend | `info` | Pino log level |
| `VITE_API_BASE_URL` | Frontend | Empty for same-origin/proxy in development | Backend origin for frontend API requests |
| `BACKEND_PORT` | Vite development server (optional) | Falls back to `PORT`, then `3000` | Explicit local proxy port override |

Safe examples are in the root [.env.example](./.env.example) and [frontend/.env.example](./frontend/.env.example). The existing local `.env` is intentionally not tracked or documented by value.

## API and documentation

- `GET /api/v1/health` — API liveness response
- `GET /api/v1/health/database` — PostgreSQL readiness via Prisma
- `GET /api/openapi.json` — OpenAPI document
- `GET /api/docs` — Swagger UI

Error responses use a consistent JSON envelope and request identifier. See [docs/api.md](./docs/api.md).

## Validation commands

```sh
npm test
npm run build
npm audit
npm audit --workspace @staymanage/backend
```

Backend tests include read-only integration checks against the configured PostgreSQL database. The test suite does not seed or delete application data.

## Project layout

```text
backend/
  prisma/                 Prisma schema and committed migrations
  scripts/                Read-only database connection check
  src/
    config/                Environment, logger, Prisma client
    controllers/           Health controllers
    middleware/            Error and not-found handling
    routes/                Versioned API and health routes
    services/              Health checks
    types/                 Validated API response types
    utils/                 HTTP error type
  tests/                   Backend integration tests
frontend/
  src/
    components/            Application shell and shadcn/ui-compatible primitives
    features/health/       API health client and status display
    lib/                   Shared API client and class utilities
    pages/                 Overview placeholder and system status
    test/                  Frontend test setup
docs/                      API and architecture notes
```
