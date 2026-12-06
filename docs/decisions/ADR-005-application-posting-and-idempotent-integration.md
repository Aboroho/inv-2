# ADR-005: Application-level posting contracts and idempotent external reconciliation

- Decision ID: ADR-005
- Title: Source-owned domain facts, Finance-owned journal posting, and snapshot-based courier reconciliation
- Status: Proposed (Phase 01 architecture recommendation; not yet accepted by project owner)
- Date: 2026-12-06

## Context
The modular monolith must keep Inventory, Procurement, Sales, Courier and Finance independently responsible while preventing duplicate stock movements or journals during concurrent commands, provider retries and Payment ID re-fetch. Hostinger shared hosting does not provide a guaranteed permanent worker. The user confirmed double-entry, automatic applicable postings, preserved settlement snapshots and no duplicate financial transactions on repeated synchronization.

## Options considered
1. Allow each source module to directly insert/update journal rows and settlement data. This duplicates finance policy and weakens controls.
2. Use Finance-owned application posting contracts with a unique source event/idempotency key; source domains retain their operational facts.
3. Use separate always-running message broker/worker or microservice. This adds a hosting dependency and conflicts with current modular-monolith/shared-hosting target.

## Proposed decision
- Source modules own immutable business evidence and request automatic postings via explicit Finance application contracts; Finance alone validates and writes journal entries/lines.
- Local synchronous domain changes and required journal/source updates should commit in the same DB transaction where practical.
- External courier HTTP calls run outside transactions. Persist each attempt and immutable raw/normalized response snapshot, then apply matched updates/postings in retriable idempotent transactions.
- Enforce unique source identity for stock movements and generated journals; repeated requests/re-fetches do not duplicate an economic event. Differences are explicit snapshots/adjustments/reversals, never silent overwrites.
- Use a DB-backed outbox/job and bounded finite cron invocation only when asynchronous retries are needed; no permanent worker/Redis requirement.
- Composition-level use cases coordinate modules through contracts to avoid circular dependencies.

## Consequences
Clear source ownership and unique posting keys reduce duplicate/partial-write risk, but require transaction boundaries, reconciliation statuses and repair tooling. External calls cannot be atomic with MySQL; the design must show pending/failure state and safely retry. Exact event-to-account mapping still requires owner approval and is documented in `docs/accounting/event-posting-architecture.md`.

## Approval required
Owner should accept, reject or amend this recommendation before Phase 02 final transaction/outbox schema design. This proposed ADR does not alter ADR-001 through ADR-004 or introduce an implementation requirement beyond confirmed idempotency and accounting controls.
