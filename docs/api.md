# Foundation API

All application endpoints are versioned under `/api/v1`.

## Health

### `GET /api/v1/health`

Returns API liveness:

```json
{
  "status": "ok",
  "service": "staymanage-api",
  "timestamp": "2026-12-10T00:00:00.000Z"
}
```

### `GET /api/v1/health/database`

Executes a read-only `SELECT 1` through Prisma. Returns `200` with:

```json
{
  "status": "ok",
  "checks": {
    "database": "ok"
  }
}
```

Returns `503 DATABASE_UNAVAILABLE` when the query fails. Internal connection details are not included in the response.

## OpenAPI

- JSON definition: `/api/openapi.json`
- Swagger UI: `/api/docs`

## Error envelope

Errors use a stable shape and include the request identifier:

```json
{
  "error": {
    "code": "NOT_FOUND",
    "message": "The requested resource was not found.",
    "requestId": "1"
  }
}
```

Unexpected errors return a generic `500` message; internal error details are logged server-side.
