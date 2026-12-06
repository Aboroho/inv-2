# Implementation status

Last updated: 2026-12-06 (UTC)

Overall project phase: **Phase 01 domain analysis complete; Phase 02 is blocked pending owner review/approval of P0 business policies.**

## Phase checklist
- [x] Phase 00 project foundation scaffolding, docs and application verification (Prisma engine validation/generation remains environment-blocked; see below).
- [x] Phase 01 BRD restoration, requirements traceability, conceptual domain model, bounded contexts/workflows, invariants, ADR review and open decisions. “Complete” refers to analysis/documentation only; no domain system implementation.
- [ ] Phase 02 approved database model, Prisma business schema and migrations — **blocked; do not start until owner reviews `docs/decisions/BUSINESS-POLICY-REVIEW.md` and answers/approves P0 items OPEN-001–OPEN-009.**
- [ ] Phase 03 authentication/permissions.
- [ ] Phases 04–12 products, inventory, purchases, orders, delivery, courier, accounting, employees.
- [ ] Phases 13–15 frontend shell/workflows/reports.
- [ ] Phase 16 integration, security and QA.
- [ ] Phase 17 deployment/operations.

## Completed foundation (scaffolding only)
- [x] pnpm 12.26.0 workspace and lockfile for independently deployable `apps/web` and `apps/api`.
- [x] Next.js 16.5.0 App Router placeholder web app.
- [x] NestJS 12.6.3 REST skeleton, `GET /api/v1/health`, validation pipe, CORS allowlist and Swagger/OpenAPI for actual route.
- [x] Prisma 7.10.1/MySQL configuration skeleton with no business entities, migrations or seeds.
- [x] Environment examples without real credentials.
- [x] TypeScript 6.0.3 / ESLint 10.16.0 strict peer configuration.
- [x] Root agent/contribution docs and complete prompt library.
- [x] Hosting compatibility report; four accepted initial ADRs.

## Completed Phase 01 analysis
- [x] Supplied original attachment `BRD.txt` copied verbatim to `docs/business/business-requirements.md`. SHA-256 matches source: `1466dd19f256254a29af24b619299f29c54401c17e419856b75182c6b4d00dbf`.
- [x] BRD provenance, primary-source rule and requirement precedence documented. Reconciliation records all confirmed overrides without editing source.
- [x] BRD sections 1–18 traced to bounded contexts and analysis documents.
- [x] Conceptual domain entities, relationships and candidate integrity constraints documented; explicitly not a schema.
- [x] Module ownership, responsibilities, contract dependencies, transaction boundaries and no-cycle composition rule documented.
- [x] Workflows documented for order/reservation/dispatch/delivery/returns, purchases/receiving, transfer, exchanges, courier booking/tracking, Payment ID settlement, finance posting, employee/account permissions.
- [x] Inventory custody/availability, shared business-wide variant WAC, delivered-only COGS, courier-return vs physical receiving, and transfer financial neutrality are explicit invariants.
- [x] Existing ADR-001–004 reviewed and retained; proposed ADR-005 created for idempotent module posting/reconciliation patterns. Proposed status does not imply acceptance.
- [x] Confirmed decisions removed from open register. Only genuine operational/business policy and provider/account-specific questions remain open.
- [x] No full Prisma schema, business API, UI workflow, DB migration or integration was implemented.

## Domain documents
- Source: `docs/business/business-requirements.md`, provenance: `docs/business/BRD-source.md`.
- Rules/reconciliation: `docs/business/business-rules.md`, `docs/business/decision-reconciliation.md`.
- Traceability/model: `docs/architecture/requirements-traceability.md`, `docs/architecture/domain-model.md`.
- Ownership/contracts: `docs/architecture/module-boundaries.md`, `docs/architecture/domain-workflows.md`.
- Lifecycle: `docs/business/order-lifecycle.md`, `purchase-and-transfer-lifecycle.md`, `delivery-return-exchange-lifecycle.md`, `docs/inventory/lifecycle.md`, `docs/integrations/courier-settlement-lifecycle.md`.
- Finance/people: `docs/accounting/event-posting-architecture.md`, `docs/security/employee-permission-model.md`.
- Decisions: `docs/decisions/OPEN-DECISIONS.md`; ADR index `docs/decisions/README.md`.

## Business-policy review before Phase 02
- [x] Reviewed all 14 unresolved entries OPEN-001–OPEN-014 against the preserved BRD and relevant domain, inventory, order, purchase, return, courier, accounting and employee docs.
- [x] Created `docs/decisions/BUSINESS-POLICY-REVIEW.md` with alternatives, pros/cons, recommendations, business examples, inventory/order/accounting/reporting/database impacts and timing for each decision.
- [x] Prioritized approvals: P0 OPEN-001–OPEN-009 before schema; P1/P2 items can be safely deferred only as specified in the register/review.
- [x] Updated `docs/decisions/OPEN-DECISIONS.md`; confirmed user decisions remain explicitly confirmed, not reopened.
- [x] Validated local Markdown links, coverage of OPEN-001–OPEN-014 in the review/register, and confirmed-decision guardrails.
- [x] `git diff --check` — passed (tracked diff).
- [ ] Owner approval/answers for P0 recommendations — pending. No schema task may begin until completed.

## Implemented application surface (unchanged)
- API: `GET /api/v1/health` only (process liveness; not database readiness).
- Swagger UI: `/api/docs`; JSON `/api/docs-json`; lists only actual route.
- Web: static foundation placeholder, no login, business workflow or database access.

## Verification status
Prior foundation verification (unchanged by docs-only domain analysis):
- `pnpm install --frozen-lockfile` — passed.
- `pnpm peers check` — passed.
- `pnpm build` — passed for Nest API and Next.js web.
- `pnpm lint` — passed.
- `pnpm typecheck` — passed.
- `pnpm test` — passed, 1 API health response unit test.
- Runtime smoke — API health JSON and Swagger health response schema succeeded; web root returned HTTP 200.

For this domain-analysis task:
- Source copy integrity — passed: `sha256sum /tmp/arena-coding-uploads/BRD.txt docs/business/business-requirements.md` produced identical digest above.
- Prompt/documentation completeness and source traceability reviewed; local Markdown links resolve; Phase 01 prompt contains all required work-order sections.
- `git diff --check` — passed after final documentation changes.
- No application code or DB changes; application tests/build were not repeated because changes were docs-only. Prior foundation verification remains separately recorded above.

## Prisma limitation (still not verified)
`pnpm --filter @business/api db:validate` and `db:generate` were attempted previously but could not fetch the Prisma schema engine from `binaries.prisma.sh` under sandbox network restrictions. No DB service/credentials were provisioned. **Prisma validation, client generation and database connectivity are not verified.** No migration was run.

## Open decisions / risks
See `docs/decisions/OPEN-DECISIONS.md` and the owner-facing `docs/decisions/BUSINESS-POLICY-REVIEW.md`. P0 approvals required before any Phase 02 schema work: additional purchase-cost allocation; WAC custody scope/return valuation; line delivery/refusal/return semantics; exchange aggregate relationships; Decimal precision/rounding; order economics/accrual mappings; settlement allocation/idempotency; supplier receipt/invoice/payable lifecycle; and adjustment/negative-stock controls. Other policies and external verification are explicitly prioritized for later phases.

Confirmed choices (two stores, one-store order, no partial dispatch, partial delivery, Steadfast booking/tracking and Payment ID settlement, shared per-variant WAC, financially neutral transfers, double-entry BDT July–June accrual, automatic journals, Admin/Accountant manual journals, Hostinger target, technology stack, modular monolith/API-first) are **not unresolved**. See `business-rules.md`.

## Next recommended task
**Owner review only; Phase 02 has not started.** Ask the owner to answer/approve P0 OPEN-001–OPEN-009 using `docs/decisions/BUSINESS-POLICY-REVIEW.md`. Record the answers in `docs/business/business-rules.md` and `docs/decisions/OPEN-DECISIONS.md`, then select `prompts/02-database-schema-and-migrations.md`. Do not begin schema work before the owner review. Prisma engine validation/client generation must also be rerun in an environment with engine access; do not claim it passed until verified.
