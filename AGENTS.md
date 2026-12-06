# Agent operating instructions

## Project overview
This repository bootstraps a centralized business management system for a women's shoes and bags retailer in Bangladesh. The complete application is **not** implemented. The original BRD was absent at initial bootstrap but has since been supplied and preserved verbatim at `docs/business/business-requirements.md`; it is the primary business requirements source. Confirmed overrides are recorded separately in `docs/business/business-rules.md` and `decision-reconciliation.md`.

## Required context and protocol
Before work: (1) read this file, `IMPLEMENTATION_STATUS.md`, and `HANDOFF.md`; (2) read `docs/business/business-requirements.md`, the relevant domain/architecture documents and ADRs; (3) inspect the repository and `git status`; (4) compare requested work to implemented work; (5) identify prerequisites, risks and decisions. Investigate discrepancies instead of assuming docs or code are correct. Do not duplicate implemented features.

During work: keep to assigned scope; preserve existing working code; no silent requirements/architecture changes, invented business decisions, invented third-party API behavior, hardcoded credentials, floating-point money, unrelated cleanup, or blanket deletion/replacement. Prefer small, reviewable changes and existing conventions. Do not add dependencies without a concrete need. Critical inventory and financial writes require transactional, concurrency-aware and idempotent design. Record unresolved questions rather than guessing; choose reversible safe defaults only where progress is not blocked.

Before finishing: run applicable tests, lint, typecheck and build; review the diff; update `IMPLEMENTATION_STATUS.md`, `HANDOFF.md`, and relevant docs/ADRs; clearly list tests not run and issues. Never report unrun tests as passing or incomplete work as complete.

## Stack and architecture
- pnpm workspace monorepo; independently buildable/deployable `apps/web` (Next.js App Router) and `apps/api` (NestJS REST API); MySQL through Prisma. TypeScript throughout.
- Modular monolith. Backend is the business-rule/security authority and is independently usable; browser talks to backend HTTP APIs only. Do not create microservices or access DB from frontend.
- Keep HTTP controllers thin; separate application use cases, domain policy, persistence/repositories, DTO validation, authorization and external adapters. Document module boundaries before creating modules; avoid circular dependencies and empty placeholder modules.
- API base `/api/v1`; OpenAPI documents only implemented endpoints. Use DTO validation, consistent errors/pagination, and explicit auth/idempotency semantics as features arrive.
- Don't implement full business schema/workflows in foundation phase. Read documented architecture before extending.

## Confirmed business rules (must not be overridden)
- Two independent stores; each order is fulfilled from exactly one store; transfers supported; partial delivery supported, not partial dispatch.
- Business-wide weighted average cost by product variant shared across stores. Receipts change that average; transfers only relocate stock and do not change quantity total, average cost, or financials. Preserve purchase/receipt/movement history and carrying cost.
- Distinguish physical, reserved, available, inter-store in-transit, courier custody, return-awaiting-inspection and damaged/unsellable inventory. Reservation does not remove physical stock. Dispatch changes custody; recognize sale and COGS only for confirmed delivered quantities. Only physically received and inspected sellable returns become available.
- Track delivery outcome and quantities per order line; courier tracking state is separate from internal order state. Courier-return status is not proof of physical receipt.
- Steadfast is initial courier. Booking/tracking and Payment ID settlement integration are required. Verify official current docs when implementing; do not invent endpoint/auth/payload semantics. Match fetched settlement records by our internal Order ID, support a payment with many orders and unmatched items, preserve raw responses/snapshots, make sync idempotent.
- Accounting is double-entry, BDT, July–June financial year, accrual; decimal monetary values only. Balanced journals; manual journals restricted to authorized Admin/Accountant; preserve posted/audit history; synchronization must not duplicate postings.
- Individual employee accounts, customizable permissions, store-based access; backend is security boundary. Preserve financial/inventory history; order edits before dispatch, controlled corrections after.

## Coding, database, security and testing standards
- Follow local formatting/configuration. Prefer strict TypeScript, descriptive names, small functions, explicit public contracts, validated inputs and domain-specific errors.
- Prisma/MySQL: explicit PK/FK, unique constraints and query indexes; integer quantities unless a documented need for fractionality; consistent UTC timestamps; Decimal for money/cost; archival and retention over destructive deletes; documented migrations. Use transactions for multi-record operations and design for concurrent requests/overselling and idempotent retries. Stock ledger and posted journals are auditable histories, not a mutable balance alone.
- Never commit secrets or real `.env`; validate config at startup. Hash passwords using a current, suitable secure algorithm when auth is implemented. Enforce authorization/store access server-side; secure CORS; DTO validation; rate limiting where hosting supports; safe error messages, audit important actions, parameterized Prisma access, backup/recovery.
- Add tests for domain rules, authorization, idempotency, concurrency/data integrity and API behavior. No fake integration success. Run and report actual tests, lint, types and build.

## Documentation and decision control
Priority for conflicts: explicit user-confirmed decisions, newest user-approved clarification, preserved BRD, accepted ADR, then recommendation. The BRD is present at `docs/business/business-requirements.md`; preserve its source text and document reconciliations separately. Label confirmed decisions, BRD requirements, technical decisions, assumptions and unresolved questions separately. Never silently rewrite a requirement or accepted ADR. Propose change with a proposed ADR and impact assessment. Every substantive behavior/architecture/schema change must update relevant docs, tests, status and handoff. Preserve the user's supplied BRD verbatim when obtained; don't reconstruct it from summaries.

## Completion report required
Every agent must report: Task assigned; Work completed; Files created; Files modified; Database changes; API changes; Tests executed; Test results; Build results; Known issues; Unresolved decisions; Security considerations; Remaining work; Recommended next prompt. Also update handoff/status before ending.
