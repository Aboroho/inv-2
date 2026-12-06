# Phase 16 — Integration testing, security and QA

## 1. Agent role
Act as a senior engineer/architect responsible for validate end-to-end workflows, data integrity, security, concurrency and performance across actual implemented capabilities. in this business management system. Deliver production-minded, testable work that continues the actual repository state; do not write a speculative greenfield replacement.

## 2. Required context files to read
`AGENTS.md`; `IMPLEMENTATION_STATUS.md`; `HANDOFF.md`; `docs/business/business-requirements.md` and relevant sections of `docs/business/business-rules.md`; relevant architecture/module, database/API/security/deployment docs; accepted ADRs; relevant app/package files and tests; this prompt. If BRD is still missing, ask for it and do not claim requirement coverage is complete.

## 3. Dependencies and prerequisites
Phase 00 verified foundation; user supplies original BRD; complete and accepted Phase 01 domain/module model. For this phase, verify the previous dependent phase from `IMPLEMENTATION_STATUS.md`; stop or scope down if a blocker means unsafe assumptions would be required.

## 4. Exact scope
Validate end-to-end workflows, data integrity, security, concurrency and performance across actual implemented capabilities.

## 5. Tasks to perform
Review requirements traceability; build test matrix for order-to-delivery/return, receiving/valuation, transfers, courier settlement, journals, payroll where implemented; run disposable DB migrations/integration tests; security threat review (authz IDOR, secrets, injection, CORS, CSRF/rate limits, PII); concurrency/idempotency tests; dependency scan/performance and backup restore rehearsal; triage defects by severity.

## 6. Business rules to respect
All confirmed rules remain intact; never mask gaps or failures; critical history immutable and retry safe.
Also obey the conflict precedence and data-integrity/security rules in `AGENTS.md`.

## 7. Expected files/modules
Tests across API/web/DB; security report, remediation PRs only scoped/approved; docs and deployment checklist.
Inspect and extend the actual project paths; these are expected locations, not a command to overwrite existing files.

## 8. Testing requirements
Run full tests/lint/typecheck/build/security tools available; record exact versions/results; repeat after fixes.
Run exact relevant checks available, and record commands/output summaries. Never fabricate a passing result when an environment prerequisite is missing.

## 9. Acceptance criteria
No critical/high unresolved release blockers; remaining risks are explicit with owner; report reproducible evidence.

## 10. Explicitly excluded tasks
Do not mark untested features complete or claim unavailable test environment passed; do not silently widen scope.
Do not silently expand scope. Record cross-phase dependencies as follow-up work.

## 11. Required documentation updates
Update traceability, security/testing docs, status/handoff and ADRs. Update `IMPLEMENTATION_STATUS.md` and `HANDOFF.md`; include ADR proposed/accepted status and operational impact where decisions changed.

## 12. Required handoff
Recommend Phase 17 only when release criteria met. Explain exact starting files/commands for the next agent, list unresolved questions and verification evidence, and provide the mandatory completion report.

## Required operating protocol (mandatory)
Before starting: read `AGENTS.md`, `IMPLEMENTATION_STATUS.md`, `HANDOFF.md`; read the complete preserved BRD at `docs/business/business-requirements.md`, relevant domain/architecture/security/database docs, and accepted ADRs; if the BRD is absent in a future checkout, request it rather than fabricate; inspect repository and Git status; compare actual implementation to task; verify dependencies, scope and risks. Resolve code/docs conflicts before edits.
During work: follow existing architecture, do not duplicate functionality or blindly overwrite; keep scope focused; no invented business/provider behavior, secrets, unnecessary dependencies or silent business/ADR changes; test critical rules; document behavior changes. If a decision is missing, record it with impact and ask.
Before finishing: review diff; run relevant tests, lint, typecheck/build; state tests not run; update `IMPLEMENTATION_STATUS.md`, `HANDOFF.md`, relevant docs and ADRs; never claim unrun tests passed or unfinished work complete.

## Mandatory completion report
Finish with: Task assigned; Work completed; Files created; Files modified; Database changes; API changes; Tests executed; Test results; Build results; Known issues; Unresolved decisions; Security considerations; Remaining work; Recommended next prompt.
