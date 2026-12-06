# Current handoff

Date: 2026-12-06 (UTC)

Current assignment: Review all unresolved business policies and prepare an owner decision brief before database design.

Outcome: Policy review prepared; Phase 02 is **blocked pending owner review/approval**. No schema or API implementation was done.

## What was completed
- Read `AGENTS.md`, `IMPLEMENTATION_STATUS.md`, the previous `HANDOFF.md`, the full preserved BRD, confirmed business rules, reconciliation, open register, and relevant domain/model/workflow, inventory, order, purchase/transfer, delivery/return/exchange, courier settlement, accounting and employee access documentation.
- Assessed every existing open decision OPEN-001 through OPEN-014; separated genuine policy questions from confirmed user decisions and external verification/deployment tasks.
- Created `docs/decisions/BUSINESS-POLICY-REVIEW.md` with priority, current BRD context, reason, practical alternatives and pros/cons, proposed recommendation, example, inventory/order/accounting/reporting/database effects, timing, and owner response status.
- Updated `docs/decisions/OPEN-DECISIONS.md` with P0/P1/P2 priority and explicit Phase 02 gate. Confirmed decisions are listed as confirmed and are not reopened.
- Updated implementation status and changelog. Did not implement schema, migrations, seed data, APIs, or business workflows.

## Priority owner approvals needed before Phase 02
**P0 — pending; do not start Phase 02 until the owner reviews and answers:**
1. OPEN-001: what additional purchase costs are capitalized and allocation method.
2. OPEN-002: WAC quantity/value scope across owned custody states and return/damage valuation.
3. OPEN-003: refused vs post-delivery returned vs courier-return quantities and line equation.
4. OPEN-004: exchange aggregate/replacement fulfillment relationship (commercial detail can be completed later).
5. OPEN-005: BDT monetary and unit-WAC Decimal precision/rounding policy (detailed chart/opening balances may be approved before posting).
6. OPEN-006: line/order economics and delivery/accrual event mapping, including the BRD §12 profit illustration.
7. OPEN-007: settlement batch/line/order cardinality and correction/re-fetch idempotency policy.
8. OPEN-008: supplier receipt, invoice, payable and payment lifecycle.
9. OPEN-009: negative-stock and adjustment/discrepancy permission and approval model.

The detailed recommendations are proposals, not approved facts. P1/P2 priorities and safe deferrals are in the register and review document. Official Steadfast API behavior must be verified from current official docs before Phase 09/10; no endpoint or payload has been assumed.

## Files created
- `docs/decisions/BUSINESS-POLICY-REVIEW.md`.

## Files modified
- `docs/decisions/OPEN-DECISIONS.md` — priority assignments, Phase 02 gate and confirmed decisions section.
- `IMPLEMENTATION_STATUS.md` — Phase 02 blocked and owner review task.
- `HANDOFF.md` — current assignment and next action.
- `CHANGELOG.md` — policy-review entry.

## Decisions safely deferred
- OPEN-010: human-readable order ID/status/reservation expiry details, before final Sales schema/API; stable internal IDs and store rules remain unaffected.
- OPEN-011: exact default grants and salary/attendance policy; preserve confirmed custom permissions, individual accounts, store scope and Admin/Accountant journal control. Payroll specifics wait until Phase 12.
- OPEN-012: exact privacy/retention/deletion schedule before production; use least privilege and restrictive archival now.
- OPEN-013: Hostinger account-specific Node/resource/MySQL/cron verification before Phase 17; Hostinger target remains confirmed.
- OPEN-014: official Steadfast API research before Phase 09/10; provider and required integration scope remain confirmed.
- Detailed account codes/opening balances and journal map can precede Finance posting; confirmed double-entry, BDT, July–June, accrual, automatic journals and Admin/Accountant manual journal access remain fixed.

## Validation and tests
- Reviewed all 14 decision entries against the BRD and relevant domain documents.
- No application tests, lint, typecheck, build, Prisma validation or DB connectivity checks were run; edits are documentation-only and no application code/schema changed.
- Local Markdown links resolved; OPEN-001–OPEN-014 appear in both review and register; confirmed-decision guardrail checks passed.
- `git diff --check` — passed for tracked diff. The original BRD was not modified; it intentionally preserves source formatting.
- Prior foundation status remains unchanged: builds/lint/typecheck/health test passed; Prisma schema engine validation/client generation remain blocked by sandbox access to `binaries.prisma.sh`. Do not claim database validation.

## Exact next task
Wait for the business owner to review `docs/decisions/BUSINESS-POLICY-REVIEW.md` and answer/approve P0 OPEN-001–OPEN-009. Record approved decisions in `docs/business/business-rules.md` and update the open register without changing confirmed policies. **Only after that review may the next agent start `prompts/02-database-schema-and-migrations.md`.** The Phase 02 agent must inspect actual current repository state, review proposed ADR-005, and validate Prisma in an environment where the schema engine can be downloaded.
