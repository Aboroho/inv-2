# Implementation prompt library

Each phase file is a self-contained work order. Every agent must still read the repository's current `AGENTS.md`, `IMPLEMENTATION_STATUS.md` and `HANDOFF.md`, inspect code/status and relevant BRD/ADR docs. Prompts describe expected direction, not permission to overwrite current code. The original BRD is now preserved at `docs/business/business-requirements.md`; if absent in a future checkout, request it rather than reconstruct it.

## Prompt catalogue and expected deliverables

| Phase | Prompt | Main expected output |
|---|---|---|
| 00 | [Project foundation](00-project-foundation.md) | Verified monorepo/app tooling, foundation docs and checks |
| 01 | [Domain analysis and architecture](01-domain-analysis-and-architecture.md) | BRD traceability, lifecycle models, bounded contexts, open decisions |
| 02 | [Database schema and migrations](02-database-schema-and-migrations.md) | Reviewed Prisma model/migrations and DB integrity tests |
| 03 | [Authentication and permissions](03-authentication-and-permissions.md) | Secure identity/session and backend permission/store enforcement |
| 04 | [Products and stores](04-products-and-stores.md) | Catalog/store APIs, schema and tests |
| 05 | [Inventory and stock transfers](05-inventory-and-stock-transfers.md) | Auditable stock ledger, reservations, custody and transfers |
| 06 | [Purchases and receiving](06-purchases-and-receiving.md) | Supplier/purchase/partial receipt and shared average-cost behavior |
| 07 | [Customers and orders](07-customers-and-orders.md) | Customer/order APIs, single-store reservation and lifecycle |
| 08 | [Delivery, returns and exchanges](08-delivery-returns-and-exchanges.md) | Line-level delivery, physical return inspection and exchange flow |
| 09 | [Steadfast booking and tracking](09-steadfast-booking-and-tracking.md) | Official-doc-backed provider adapter, booking/tracking snapshots |
| 10 | [Courier payment settlement](10-courier-payment-settlement.md) | Payment ID matching, unmatched review and idempotent reconciliation |
| 11 | [Double-entry accounting](11-double-entry-accounting.md) | Balanced auditable journal posting, account and reporting foundation |
| 12 | [Employees, attendance and payroll](12-employees-attendance-and-payroll.md) | Employee/attendance/leave/payroll flows under approved policy |
| 13 | [Frontend shell and design system](13-frontend-shell-and-design-system.md) | Accessible Next shell, API client and shared visual conventions |
| 14 | [Frontend business modules](14-frontend-business-modules.md) | API-backed workflow screens, forms, tables and error states |
| 15 | [Reports and dashboard](15-reports-and-dashboard.md) | Defined/reconciled report APIs and dashboard |
| 16 | [Integration testing and security](16-integration-testing-and-security.md) | End-to-end, security, integrity and performance evidence |
| 17 | [Hostinger deployment and operations](17-hostinger-deployment-and-operations.md) | Verified deployment, scheduled tasks, backup/restore and runbooks |

## Execution order and dependencies
Use status/handoff as source of truth. Phase 00 is foundation and verification; Phase 01 requires complete BRD/domain analysis. Phase 02 requires accepted boundaries and only then creates schema/migrations. Phases 03–12 depend on schema and each preceding domain foundation; later ones should not be started ahead of their dependencies merely because the prompt exists. Phase 13 frontend shell requires a stable auth/API convention; Phase 14 requires real APIs; Phase 15 requires stable operational and finance definitions; Phase 16 validates integrated capabilities; Phase 17 deploys only after QA readiness.

Recommended sequence: `00 → 01 → 02 → 03 → 04 → 05 → 06 → 07 → 08 → 09 → 10 → 11 → 12 → 13 → 14 → 15 → 16 → 17`.

### Possible independent work
Once Phase 01 architecture/API and permission contracts are accepted, documentation-only tasks, isolated test-writing, and (with explicit coordination) independent frontend-shell work may proceed in parallel. Phase 09 courier booking/tracking can be parallelized with Phase 11 finance only if they work in non-overlapping paths and event contracts are approved; Phase 10 settlement still depends on verified Phase 09 docs and finance posting contract. The normal safe default is sequential execution.

### Never run concurrently without explicit file ownership
Do not concurrently modify Prisma schema/migrations, common API contracts, inventory ledger, shared order lifecycle, auth policy, journal posting, or `IMPLEMENTATION_STATUS.md`/`HANDOFF.md`. Phases 02–12 are sequential because their data/workflow contracts build on one another. Phases 13–15 should not run against unstable APIs. Two agents must not modify the same migration sequence or shared docs simultaneously.

## How to choose next prompt
1. Read current `IMPLEMENTATION_STATUS.md` checklists and incomplete/blocked items.
2. Read `HANDOFF.md` for exact prior task, command results, risks, next starting point.
3. Inspect Git status and actual code; status can lag code and is not proof of completion.
4. Choose the earliest incomplete dependency-safe prompt. If source BRD is missing, stop domain completion and ask owner for it; only do safe foundation verification meanwhile.
5. Do not mark prompt complete until acceptance criteria and tests actually pass. Update status/handoff and recommend the exact next prompt.

## Expected output per phase
Code/docs/tests only within scoped phase; truthful acceptance and test results; updated implementation status, current handoff, relevant architecture/requirements/ADR docs; mandatory completion report fields listed in each prompt and `AGENTS.md`. A phase output may explicitly be blocked by a missing decision/source; explain impact and ask rather than inventing.
