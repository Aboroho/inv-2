# Business Management System

A modular-monolith business management platform for a Bangladesh-based women's shoes and bags retailer. This repository contains a verified application foundation and Phase 01 domain analysis; the business workflows and database schema are not implemented yet.

## Current source of requirements
The original BRD is preserved verbatim at `docs/business/business-requirements.md` and is the primary business requirements source. Source provenance and SHA-256 are recorded in `docs/business/BRD-source.md`. Do not rewrite the source in place; confirmed overrides are documented in `docs/business/business-rules.md` and `docs/business/decision-reconciliation.md`; genuinely open policies are in `docs/decisions/OPEN-DECISIONS.md`.

## Stack
- pnpm workspace monorepo, TypeScript
- `apps/web`: Next.js App Router frontend, independently buildable/deployable
- `apps/api`: NestJS REST API, independently buildable/deployable, OpenAPI/Swagger
- Prisma ORM and MySQL; accounting base currency BDT

The browser must communicate with the API over HTTP. It must never access MySQL. Backend authorization and business rules are authoritative.

## Local setup
Prerequisites: Node.js 22+ (verify supported runtime when deploying), pnpm 12.26.0 through Corepack, and MySQL only when applying migrations or exercising database-backed behavior.

```sh
corepack enable
corepack prepare pnpm@12.26.0 --activate
pnpm install
cp apps/api/.env.example apps/api/.env
cp apps/web/.env.example apps/web/.env.local
# Configure a local MySQL DATABASE_URL only if running Prisma DB commands.
pnpm dev:api
pnpm dev:web
```

API liveness: `GET http://localhost:3001/api/v1/health`; Swagger: `http://localhost:3001/api/docs`. These are starter foundations, not readiness checks or completed features. Root commands: `pnpm build`, `pnpm lint`, `pnpm typecheck`, `pnpm test`. Database commands are listed in `apps/api/package.json`; migration commands must only be used after schema review and a development DB is provisioned.

## Project guidance
Start with `AGENTS.md`, then `IMPLEMENTATION_STATUS.md` and `HANDOFF.md`. Continue via `prompts/README.md`; the handoff identifies the immediate next action. Architecture, database, security, deployment and domain conventions are documented under `docs/`. No real credentials belong in Git. See `CONTRIBUTING.md` for review and testing expectations.
