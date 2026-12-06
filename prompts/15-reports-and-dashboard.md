# Phase 15 — Reports and dashboard

## 1. Agent role
Act as a senior engineer/architect responsible for implement approved operational and financial dashboard/report apis and ui with reconciled definitions. in this business management system. Deliver production-minded, testable work that continues the actual repository state; do not write a speculative greenfield replacement.

## 2. Required context files to read
`AGENTS.md`; `IMPLEMENTATION_STATUS.md`; `HANDOFF.md`; `docs/business/business-requirements.md` and relevant sections of `docs/business/business-rules.md`; relevant architecture/module, database/API/security/deployment docs; accepted ADRs; relevant app/package files and tests; this prompt. If BRD is still missing, ask for it and do not claim requirement coverage is complete.

## 3. Dependencies and prerequisites
Phase 00 verified foundation; user supplies original BRD; complete and accepted Phase 01 domain/module model. For this phase, verify the previous dependent phase from `IMPLEMENTATION_STATUS.md`; stop or scope down if a blocker means unsafe assumptions would be required.

## 4. Exact scope
Implement approved operational and financial dashboard/report APIs and UI with reconciled definitions.

## 5. Tasks to perform
Define metric formula/date/time zone/filter permissions with owner; implement backend read queries/projections; reconcile inventory to movements and financials to posted journals; support store filter only when authorized; report courier unmatched/settlement; paginate/export safely; label pending vs posted data and generated time.

## 6. Business rules to respect
Store scope server-enforced; shared average cost not per store; delivered sales/COGS only; accounting based on posted balanced journals.
Also obey the conflict precedence and data-integrity/security rules in `AGENTS.md`.

## 7. Expected files/modules
Reporting module API/read models, frontend dashboard, tests/docs.
Inspect and extend the actual project paths; these are expected locations, not a command to overwrite existing files.

## 8. Testing requirements
Fixture reconciliation tests for totals/date boundaries/permissions; performance with indexes and bounded query; accessibility.
Run exact relevant checks available, and record commands/output summaries. Never fabricate a passing result when an environment prerequisite is missing.

## 9. Acceptance criteria
Every KPI has documented formula/source/period; totals reconcile; no cross-store leak or double count.

## 10. Explicitly excluded tasks
Do not invent financial KPI formulas or treat courier tracking as settlement.
Do not silently expand scope. Record cross-phase dependencies as follow-up work.

## 11. Required documentation updates
Update metric dictionary, docs/status/handoff. Update `IMPLEMENTATION_STATUS.md` and `HANDOFF.md`; include ADR proposed/accepted status and operational impact where decisions changed.

## 12. Required handoff
Recommend Phase 16. Explain exact starting files/commands for the next agent, list unresolved questions and verification evidence, and provide the mandatory completion report.

## Required operating protocol (mandatory)
Before starting: read `AGENTS.md`, `IMPLEMENTATION_STATUS.md`, `HANDOFF.md`; read the complete preserved BRD at `docs/business/business-requirements.md`, relevant domain/architecture/security/database docs, and accepted ADRs; if the BRD is absent in a future checkout, request it rather than fabricate; inspect repository and Git status; compare actual implementation to task; verify dependencies, scope and risks. Resolve code/docs conflicts before edits.
During work: follow existing architecture, do not duplicate functionality or blindly overwrite; keep scope focused; no invented business/provider behavior, secrets, unnecessary dependencies or silent business/ADR changes; test critical rules; document behavior changes. If a decision is missing, record it with impact and ask.
Before finishing: review diff; run relevant tests, lint, typecheck/build; state tests not run; update `IMPLEMENTATION_STATUS.md`, `HANDOFF.md`, relevant docs and ADRs; never claim unrun tests passed or unfinished work complete.

## Mandatory completion report
Finish with: Task assigned; Work completed; Files created; Files modified; Database changes; API changes; Tests executed; Test results; Build results; Known issues; Unresolved decisions; Security considerations; Remaining work; Recommended next prompt.
