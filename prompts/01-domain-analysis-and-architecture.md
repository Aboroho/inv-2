# Phase 01 — Domain analysis and architecture

## 1. Agent role
Act as a senior software architect and domain analyst responsible for translating the complete BRD and confirmed decisions into a validated domain model, bounded contexts, workflows, invariants, ownership boundaries and architecture decisions for this business management system. Deliver production-minded, testable work that continues the actual repository state; do not write a speculative greenfield replacement.

## 2. Required context files to read
`AGENTS.md`; `IMPLEMENTATION_STATUS.md`; `HANDOFF.md`; `docs/business/business-requirements.md` and relevant sections of `docs/business/business-rules.md`; relevant architecture/module, database/API/security/deployment docs; accepted ADRs; relevant app/package files and tests; this prompt. If BRD is still missing, ask for it and do not claim requirement coverage is complete.

## 3. Dependencies and prerequisites
Phase 00 verified foundation; user supplies original BRD; actual prerequisite state must be verified from status and code. For this phase, verify the previous dependent phase from `IMPLEMENTATION_STATUS.md`; stop or scope down if a blocker means unsafe assumptions would be required.

## 4. Exact scope
Translate complete BRD and confirmed decisions into validated domain model, bounded contexts, workflows, invariants, ownership and architecture decisions.

## 5. Tasks to perform
Read and cite the preserved BRD; if missing, stop short of asserting completeness and request it. Map requirements to actors/use cases/data ownership; define lifecycle diagrams for procurement, stock, transfer, reservation, order, delivery, returns, courier and accounting; identify domain entities/value concepts and transaction boundaries; define module dependency graph and event/port contracts; distinguish requirements/clarifications/assumptions/open questions; assess concurrency, audit, retention, deployment and reports; produce proposed/accepted ADRs only with status clarity.

## 6. Business rules to respect
Preserve confirmed rules: one store/order; shared variant weighted average; transfers neutral; line-based delivered recognition/returns inspection; Steadfast payment idempotency; accrual double-entry BDT etc.
Also obey the conflict precedence and data-integrity/security rules in `AGENTS.md`.

## 7. Expected files/modules
docs/business, docs/architecture, docs/decisions, data-model overview and any domain glossary.
Inspect and extend the actual project paths; these are expected locations, not a command to overwrite existing files.

## 8. Testing requirements
Review completeness traceability; validate workflows against all rules; no code changes required unless assigned and justified.
Run exact relevant checks available, and record commands/output summaries. Never fabricate a passing result when an environment prerequisite is missing.

## 9. Acceptance criteria
Every confirmed requirement mapped; modules/dependencies acyclic; open questions with impact/owner; no invented answers.

## 10. Explicitly excluded tasks
Do not implement Prisma schema, migrations, APIs, UI, or assume complete BRD when absent.
Do not silently expand scope. Record cross-phase dependencies as follow-up work.

## 11. Required documentation updates
Update domain maps, boundaries, decision log/ADRs, status and handoff. Update `IMPLEMENTATION_STATUS.md` and `HANDOFF.md`; include ADR proposed/accepted status and operational impact where decisions changed.

## 12. Required handoff
Recommend Phase 02 once owner accepts domain model and critical ambiguities identified. Explain exact starting files/commands for the next agent, list unresolved questions and verification evidence, and provide the mandatory completion report.

## Required operating protocol (mandatory)
Before starting: read `AGENTS.md`, `IMPLEMENTATION_STATUS.md`, `HANDOFF.md`; read the complete preserved BRD at `docs/business/business-requirements.md` and relevant domain/architecture/security/database docs and accepted ADRs; inspect repository and Git status; compare actual implementation to task; verify dependencies, scope and risks. If the BRD is genuinely absent in a future checkout, request it rather than fabricate. Resolve code/docs conflicts before edits.
During work: follow existing architecture, do not duplicate functionality or blindly overwrite; keep scope focused; no invented business/provider behavior, secrets, unnecessary dependencies or silent business/ADR changes; test critical rules; document behavior changes. If a decision is missing, record it with impact and ask.
Before finishing: review diff; run relevant tests, lint, typecheck/build; state tests not run; update `IMPLEMENTATION_STATUS.md`, `HANDOFF.md`, relevant docs and ADRs; never claim unrun tests passed or unfinished work complete.

## Mandatory completion report
Finish with: Task assigned; Work completed; Files created; Files modified; Database changes; API changes; Tests executed; Test results; Build results; Known issues; Unresolved decisions; Security considerations; Remaining work; Recommended next prompt.
