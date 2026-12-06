# Phase 02 — Database schema and migrations

## 1. Agent role
Act as a senior engineer/architect responsible for design and implement reviewed initial prisma/mysql schema and safe migration strategy from accepted domain architecture. in this business management system. Deliver production-minded, testable work that continues the actual repository state; do not write a speculative greenfield replacement.

## 2. Required context files to read
`AGENTS.md`; `IMPLEMENTATION_STATUS.md`; `HANDOFF.md`; `docs/business/business-requirements.md` and relevant sections of `docs/business/business-rules.md`; relevant architecture/module, database/API/security/deployment docs; accepted ADRs; relevant app/package files and tests; this prompt. If BRD is still missing, ask for it and do not claim requirement coverage is complete.

## 3. Dependencies and prerequisites
Phase 00 verified foundation; user supplies original BRD; complete and accepted Phase 01 domain/module model. For this phase, verify the previous dependent phase from `IMPLEMENTATION_STATUS.md`; stop or scope down if a blocker means unsafe assumptions would be required.

## 4. Exact scope
Design and implement reviewed initial Prisma/MySQL schema and safe migration strategy from accepted domain architecture.

## 5. Tasks to perform
Read BRD, approved Phase 01 model and ADRs. Map aggregates and immutable histories; define PK/FK/unique/indexes, archival/reference policy, UTC/date choices and decimal/quantity scale; implement schema and generated client per installed Prisma version; implement only approved migration(s), review SQL for locks/destructive behavior; design deterministic dev seed (no fabricated business history); test constraints, migration and rollback/forward recovery with disposable MySQL when available; document transaction/concurrency/idempotency strategies.

## 6. Business rules to respect
Business-wide variant weighted average, stock ledger/state separation, one-store order, delivery quantities, journal balanced/idempotent, no float money, preserve historical facts.
Also obey the conflict precedence and data-integrity/security rules in `AGENTS.md`.

## 7. Expected files/modules
apps/api/prisma schema/config/migrations/seed; docs/database; tests.
Inspect and extend the actual project paths; these are expected locations, not a command to overwrite existing files.

## 8. Testing requirements
Prisma validate/generate; migration deploy/rollback strategy; DB integration tests for FKs, uniques, decimals, indexes, critical concurrency constraints.
Run exact relevant checks available, and record commands/output summaries. Never fabricate a passing result when an environment prerequisite is missing.

## 9. Acceptance criteria
Reviewed schema matches approved model; no implicit/destructive migration; indexes and constraints justified; no real secrets/data.

## 10. Explicitly excluded tasks
Do not build workflows/controllers/UI/auth; do not add unapproved business tables or silently alter accepted rules.
Do not silently expand scope. Record cross-phase dependencies as follow-up work.

## 11. Required documentation updates
Document model, migration impact, seed strategy, status, handoff and ADRs for deviations. Update `IMPLEMENTATION_STATUS.md` and `HANDOFF.md`; include ADR proposed/accepted status and operational impact where decisions changed.

## 12. Required handoff
Recommend Phase 03 only after schema reviewed and migration verified. Explain exact starting files/commands for the next agent, list unresolved questions and verification evidence, and provide the mandatory completion report.

## Required operating protocol (mandatory)
Before starting: read `AGENTS.md`, `IMPLEMENTATION_STATUS.md`, `HANDOFF.md`; read the complete preserved BRD at `docs/business/business-requirements.md`, relevant domain/architecture/security/database docs, and accepted ADRs; if the BRD is absent in a future checkout, request it rather than fabricate; inspect repository and Git status; compare actual implementation to task; verify dependencies, scope and risks. Resolve code/docs conflicts before edits.
During work: follow existing architecture, do not duplicate functionality or blindly overwrite; keep scope focused; no invented business/provider behavior, secrets, unnecessary dependencies or silent business/ADR changes; test critical rules; document behavior changes. If a decision is missing, record it with impact and ask.
Before finishing: review diff; run relevant tests, lint, typecheck/build; state tests not run; update `IMPLEMENTATION_STATUS.md`, `HANDOFF.md`, relevant docs and ADRs; never claim unrun tests passed or unfinished work complete.

## Mandatory completion report
Finish with: Task assigned; Work completed; Files created; Files modified; Database changes; API changes; Tests executed; Test results; Build results; Known issues; Unresolved decisions; Security considerations; Remaining work; Recommended next prompt.
