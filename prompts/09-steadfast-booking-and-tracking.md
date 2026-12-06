# Phase 09 — Steadfast booking and tracking

## 1. Agent role
Act as a senior engineer/architect responsible for research official current steadfast documentation and implement modular booking/tracking adapter only from verified provider contracts. in this business management system. Deliver production-minded, testable work that continues the actual repository state; do not write a speculative greenfield replacement.

## 2. Required context files to read
`AGENTS.md`; `IMPLEMENTATION_STATUS.md`; `HANDOFF.md`; `docs/business/business-requirements.md` and relevant sections of `docs/business/business-rules.md`; relevant architecture/module, database/API/security/deployment docs; accepted ADRs; relevant app/package files and tests; this prompt. If BRD is still missing, ask for it and do not claim requirement coverage is complete.

## 3. Dependencies and prerequisites
Phase 00 verified foundation; user supplies original BRD; complete and accepted Phase 01 domain/module model. For this phase, verify the previous dependent phase from `IMPLEMENTATION_STATUS.md`; stop or scope down if a blocker means unsafe assumptions would be required.

## 4. Exact scope
Research official current Steadfast documentation and implement modular booking/tracking adapter only from verified provider contracts.

## 5. Tasks to perform
Read official docs directly; record URL/access date/version, exact auth/endpoints/fields/limits/errors; if inaccessible/ambiguous stop provider calls and ask owner. Create typed provider adapter/config, booking request/response mapping, idempotency and timeout/retry policy, tracking fetch and append-only snapshots; map external status separately from internal order; redact secrets; contract tests using verified docs/sanitized fixtures; no fabricated API.

## 6. Business rules to respect
Steadfast initial provider; modular for later providers; courier tracking separate; courier return does not indicate physical arrival; credentials env-only.
Also obey the conflict precedence and data-integrity/security rules in `AGENTS.md`.

## 7. Expected files/modules
apps/api courier adapter/module, config, tests, docs/integrations and API if internal endpoints truly implemented.
Inspect and extend the actual project paths; these are expected locations, not a command to overwrite existing files.

## 8. Testing requirements
Contract tests with documented wire shape; retry/idempotency; snapshot preservation; no credentials in logs; build/security.
Run exact relevant checks available, and record commands/output summaries. Never fabricate a passing result when an environment prerequisite is missing.

## 9. Acceptance criteria
No invented endpoint or semantics; booking and tracking outcomes explicit; raw response retained safely; internal orders unaffected by tracking alone.

## 10. Explicitly excluded tasks
Do not implement settlement Payment ID flow (Phase 10), fulfillment workflows or fake credentials.
Do not silently expand scope. Record cross-phase dependencies as follow-up work.

## 11. Required documentation updates
Update research evidence, adapter docs, risks, status/handoff and proposed ADR if needed. Update `IMPLEMENTATION_STATUS.md` and `HANDOFF.md`; include ADR proposed/accepted status and operational impact where decisions changed.

## 12. Required handoff
Recommend Phase 10 after booking/tracking passes. Explain exact starting files/commands for the next agent, list unresolved questions and verification evidence, and provide the mandatory completion report.

## Required operating protocol (mandatory)
Before starting: read `AGENTS.md`, `IMPLEMENTATION_STATUS.md`, `HANDOFF.md`; read the complete preserved BRD at `docs/business/business-requirements.md`, relevant domain/architecture/security/database docs, and accepted ADRs; if the BRD is absent in a future checkout, request it rather than fabricate; inspect repository and Git status; compare actual implementation to task; verify dependencies, scope and risks. Resolve code/docs conflicts before edits.
During work: follow existing architecture, do not duplicate functionality or blindly overwrite; keep scope focused; no invented business/provider behavior, secrets, unnecessary dependencies or silent business/ADR changes; test critical rules; document behavior changes. If a decision is missing, record it with impact and ask.
Before finishing: review diff; run relevant tests, lint, typecheck/build; state tests not run; update `IMPLEMENTATION_STATUS.md`, `HANDOFF.md`, relevant docs and ADRs; never claim unrun tests passed or unfinished work complete.

## Mandatory completion report
Finish with: Task assigned; Work completed; Files created; Files modified; Database changes; API changes; Tests executed; Test results; Build results; Known issues; Unresolved decisions; Security considerations; Remaining work; Recommended next prompt.
