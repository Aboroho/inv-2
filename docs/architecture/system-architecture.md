# System architecture

## System shape
A pnpm monorepo contains independently buildable/deployable Next.js web and NestJS API applications. The API is a modular monolith over MySQL via Prisma; no microservices, Redis, Docker, WebSockets or permanent worker process is required. Shared packages should be introduced only for stable, genuinely shared contracts/configuration; do not share backend domain internals with the UI.

## Runtime boundary
Browser/Next.js client -> documented REST API `/api/v1` -> Nest controllers -> application use cases -> domain policy -> repository/Prisma -> MySQL. External couriers are accessed by server-side adapters. Frontend must not import Prisma or contain authoritative business rules. API can serve other clients without the web app.

## Backend layering
- **HTTP/controller:** routing, auth context, status/headers and OpenAPI; no business calculations.
- **DTO/validation:** boundary parsing, whitelist and shape constraints; domain validates invariants too.
- **Application/use cases:** transaction orchestration, authorization policy invocation, idempotency, repository coordination.
- **Domain:** business invariants/policies and value concepts without framework/DB dependency where practical.
- **Persistence:** Prisma repositories, database transaction/concurrency primitives.
- **Integration adapters:** provider-specific HTTP/auth mapping; normalize at boundary and preserve source snapshots.
- **Cross-cutting:** config validation, exception mapping, audit, logging and auth.

## Domain module boundaries (Phase 01 analyzed)
The responsibilities, ownership and contract directions are documented in [`module-boundaries.md`](module-boundaries.md). They group identity/access, organization/stores, catalog, customers, inventory, procurement, sales/fulfillment, courier integration/settlement, finance/accounting, people, reporting and platform capabilities. Do not generate empty Nest modules; instantiate modules only when implementing their first vertical slice.

`domain-model.md`, `domain-workflows.md` and the business lifecycle docs describe entity relationships, transaction ownership, inventory/order/courier/accounting invariants and open questions. These are conceptual domain artifacts, not a Prisma schema or API contract.

Dependency rule: controllers/DTOs depend on application use cases; domain policy does not depend on Nest/Prisma. Modules communicate through explicit application ports/use cases and a composition root; do not directly mutate each other’s tables. External calls occur outside DB transactions; retries are idempotent. See proposed ADR-005 for source-owned facts and Finance-owned posting contracts.

## Frontend
Next.js App Router uses route groups/layouts, feature areas and shared UI. A typed API client centralizes base URL, auth headers, response/error mapping and cancellation. Forms validate shape client-side for usability and server-side authoritatively. Use accessible loading/empty/error states, pagination/filter patterns and permission-aware navigation; hidden controls never replace API authorization. API URL is configurable; no hard-coded localhost in production browser code.

## Deployment
Hostinger Business shared plan is the intended initial target: frontend and API as separate Node.js apps/domains, MySQL database. Deploy each app independently from monorepo with production build/start contract and env config. No app should rely on custom listener ports under managed hosting, inbound WebSockets, Redis, or immortal workers. See hosting report; revalidate in account dashboard at deployment.
