# Changelog

Significant project changes are recorded here. Dates use UTC. This project is pre-release; entries do not imply production readiness.

## 2026-12-06 — Foundation bootstrap
- Created pnpm monorepo structure and Next.js/NestJS starter applications.
- Added Prisma/MySQL configuration skeleton, health route and Swagger foundation.
- Added agent continuity docs, architecture/domain/deployment documentation and phased prompt library.
- Recorded that the complete BRD was absent at initial bootstrap; it was supplied in a later task and preserved in the next entry.

## 2026-12-06 — BRD restoration and Phase 01 domain analysis
- Preserved the supplied original `BRD.txt` verbatim at `docs/business/business-requirements.md`; recorded source provenance and SHA-256.
- Reconciled confirmed user decisions without rewriting the BRD, and closed the resolved “BRD missing” question.
- Added conceptual domain/entity model, requirement traceability, module ownership/dependency rules and business lifecycle analyses for purchasing, transfers, orders, inventory, delivery/returns/exchanges, courier settlement, employees/permissions and accounting postings.
- Added proposed ADR-005 for application-level posting contracts and idempotent external reconciliation; no schema, API or business workflow implementation was added.

## 2026-12-06 — Pre-schema business policy review
- Reviewed all 14 open decisions against the BRD and domain analysis; prioritized owner approvals and safe deferrals in `docs/decisions/BUSINESS-POLICY-REVIEW.md`.
- Updated `OPEN-DECISIONS.md` with P0/P1/P2 classifications and an explicit Phase 02 gate. Confirmed business choices were not reopened.
- Phase 02 remains blocked pending owner review of P0 policies. No database schema, migration, seed data or API was implemented.
