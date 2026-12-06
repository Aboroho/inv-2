# Local development

## Requirements
Use a currently supported Node LTS compatible with pinned packages (bootstrap verified on Node 22.22.3), Corepack-enabled pnpm 12.26.0, and MySQL only for future DB-backed tasks. A clean checkout uses `pnpm install` and the committed lockfile. Build scripts do not require DB credentials.

## Environment
Copy app examples to `apps/api/.env` and `apps/web/.env.local`. API loads `.env` at process startup; production should inject secrets via the platform. Set `CORS_ORIGINS` to a comma-separated explicit origin allowlist. `DATABASE_URL` uses MySQL; do not copy placeholder values into a real migration environment. Web's `NEXT_PUBLIC_API_BASE_URL` is public configuration only, never a secret.

## Commands
From repository root: `pnpm dev:api`, `pnpm dev:web`, `pnpm build`, `pnpm lint`, `pnpm typecheck`, `pnpm test`. Prisma commands: `pnpm db:validate`, `pnpm db:generate`. Migration script exists but must not be used against production without reviewed schema/SQL and backup approval. API liveness is `/api/v1/health`; Swagger is `/api/docs`.

## Repository workflow
Read AGENTS/status/handoff before taking work. Keep changes scoped, update prompt/status/handoff/docs and run relevant checks. Review generated artifacts and never commit env files, `node_modules`, `.next`, generated client or DB dumps.
