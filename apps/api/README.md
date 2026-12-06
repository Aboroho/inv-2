# API application

Independent NestJS REST backend. API is versioned under `/api/v1`; Swagger UI is served at `/api/docs`. Only `GET /api/v1/health` is implemented, and it checks process liveness only. No business modules or database model are implemented.

Copy `.env.example` to `.env` for local use. `dotenv/config` loads the local file for the process; production should inject environment variables through the host. Set `CORS_ORIGINS` to an explicit comma-separated allowlist and `DATABASE_URL` only when DB commands/features require it. Never commit `.env`.

From workspace root run `pnpm --filter @business/api dev`, `build`, `lint`, `typecheck`, or `test`. Prisma 7 reads datasource settings from `prisma.config.ts`; schema generation/validation do not migrate or connect to a production database. Inspect migration SQL before deployment.
