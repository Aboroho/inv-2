# Phase 17 — Hostinger deployment and operations

## 1. Agent role
Act as a senior engineer/architect responsible for deploy web/api independently to verified hostinger business shared plan and operationalize db, cron, monitoring, backup and recovery. in this business management system. Deliver production-minded, testable work that continues the actual repository state; do not write a speculative greenfield replacement.

## 2. Required context files to read
`AGENTS.md`; `IMPLEMENTATION_STATUS.md`; `HANDOFF.md`; `docs/business/business-requirements.md` and relevant sections of `docs/business/business-rules.md`; relevant architecture/module, database/API/security/deployment docs; accepted ADRs; relevant app/package files and tests; this prompt. If BRD is still missing, ask for it and do not claim requirement coverage is complete.

## 3. Dependencies and prerequisites
Phase 00 verified foundation; user supplies original BRD; complete and accepted Phase 01 domain/module model. For this phase, verify the previous dependent phase from `IMPLEMENTATION_STATUS.md`; stop or scope down if a blocker means unsafe assumptions would be required.

## 4. Exact scope
Deploy web/API independently to verified Hostinger Business shared plan and operationalize DB, cron, monitoring, backup and recovery.

## 5. Tasks to perform
Recheck official current Hostinger docs/account dashboard for Node versions, monorepo build/start, env, CPU/memory/process/time limits, MySQL, cron quotas and no worker/WebSocket assumptions; provision separate apps/subdomain and DB least privilege; configure secrets/CORS/TLS; reviewed migration release steps; finite DB-backed cron processing with locking; health/logging/alerts; backup and restore drill; DNS/rollback/runbook.

## 6. Business rules to respect
No mandatory Redis/Docker/inbound WS/permanent worker; migration-compatible; no secrets in build/public values; idempotent background work.
Also obey the conflict precedence and data-integrity/security rules in `AGENTS.md`.

## 7. Expected files/modules
docs/deployment, scripts/runbooks/config, provider panel setup notes (no secrets); no unrelated features.
Inspect and extend the actual project paths; these are expected locations, not a command to overwrite existing files.

## 8. Testing requirements
Staging independent deploy/build/smoke, DB migration and connectivity, cron env/UTC/overlap, health, backup restore and rollback verification; load test within account.
Run exact relevant checks available, and record commands/output summaries. Never fabricate a passing result when an environment prerequisite is missing.

## 9. Acceptance criteria
Both apps independently deployed; verified account-specific limits; restore demonstrated; secrets protected; runbooks usable.

## 10. Explicitly excluded tasks
Do not promise provider limits without evidence; do not put credentials in docs/repo; do not run destructive production migrations without approval.
Do not silently expand scope. Record cross-phase dependencies as follow-up work.

## 11. Required documentation updates
Update hosting report with evidence/date, release/backup/incident docs, status/handoff. Update `IMPLEMENTATION_STATUS.md` and `HANDOFF.md`; include ADR proposed/accepted status and operational impact where decisions changed.

## 12. Required handoff
Record operations owner and recommended next task; deployment is not proof of production readiness. Explain exact starting files/commands for the next agent, list unresolved questions and verification evidence, and provide the mandatory completion report.

## Required operating protocol (mandatory)
Before starting: read `AGENTS.md`, `IMPLEMENTATION_STATUS.md`, `HANDOFF.md`; read the complete preserved BRD at `docs/business/business-requirements.md`, relevant domain/architecture/security/database docs, and accepted ADRs; if the BRD is absent in a future checkout, request it rather than fabricate; inspect repository and Git status; compare actual implementation to task; verify dependencies, scope and risks. Resolve code/docs conflicts before edits.
During work: follow existing architecture, do not duplicate functionality or blindly overwrite; keep scope focused; no invented business/provider behavior, secrets, unnecessary dependencies or silent business/ADR changes; test critical rules; document behavior changes. If a decision is missing, record it with impact and ask.
Before finishing: review diff; run relevant tests, lint, typecheck/build; state tests not run; update `IMPLEMENTATION_STATUS.md`, `HANDOFF.md`, relevant docs and ADRs; never claim unrun tests passed or unfinished work complete.

## Mandatory completion report
Finish with: Task assigned; Work completed; Files created; Files modified; Database changes; API changes; Tests executed; Test results; Build results; Known issues; Unresolved decisions; Security considerations; Remaining work; Recommended next prompt.
