# Phase 03 — Authentication and authorization

## 1. Agent role
Act as a senior engineer/architect responsible for implement secure employee identity/login/session lifecycle, customizable roles/permissions and enforced store-level access. in this business management system. Deliver production-minded, testable work that continues the actual repository state; do not write a speculative greenfield replacement.

## 2. Required context files to read
`AGENTS.md`; `IMPLEMENTATION_STATUS.md`; `HANDOFF.md`; `docs/business/business-requirements.md` and relevant sections of `docs/business/business-rules.md`; relevant architecture/module, database/API/security/deployment docs; accepted ADRs; relevant app/package files and tests; this prompt. If BRD is still missing, ask for it and do not claim requirement coverage is complete.

## 3. Dependencies and prerequisites
Phase 00 verified foundation; user supplies original BRD; complete and accepted Phase 01 domain/module model. For this phase, verify the previous dependent phase from `IMPLEMENTATION_STATUS.md`; stop or scope down if a blocker means unsafe assumptions would be required.

## 4. Exact scope
Implement secure employee identity/login/session lifecycle, customizable roles/permissions and enforced store-level access.

## 5. Tasks to perform
Inspect accepted auth ADR and hosting/session constraints; decide only approved/session mode; implement secure hashing, login/logout/revocation/expiry and safe recovery if specified; build permission policy and role/grant management; enforce tenant/store scope in API/application/repository queries; protect routes and audit privileged changes; validate throttling, CORS/CSRF, secrets, errors; add authz matrix tests incl. cross-store IDOR.

## 6. Business rules to respect
Individual employee accounts, customizable permissions, store restrictions; backend is source of truth; manual journals later restricted Admin/Accountant.
Also obey the conflict precedence and data-integrity/security rules in `AGENTS.md`.

## 7. Expected files/modules
apps/api identity/access modules, Prisma tables/migrations if authorized, tests, API/OpenAPI; frontend auth shell only if explicitly in scope.
Inspect and extend the actual project paths; these are expected locations, not a command to overwrite existing files.

## 8. Testing requirements
Unit/integration/API tests for hashes, token/session invalidation, least privilege, cross-store leakage, rate limiting and error handling; lint/typecheck/build.
Run exact relevant checks available, and record commands/output summaries. Never fabricate a passing result when an environment prerequisite is missing.

## 9. Acceptance criteria
All protected API routes deny by default and enforce server-side permission/store scope; secrets excluded; documented threat decisions.

## 10. Explicitly excluded tasks
Do not add business workflows or weaken access for development; do not invent MFA/recovery policy if BRD unresolved.
Do not silently expand scope. Record cross-phase dependencies as follow-up work.

## 11. Required documentation updates
Update security docs, auth ADR, API docs, status/handoff. Update `IMPLEMENTATION_STATUS.md` and `HANDOFF.md`; include ADR proposed/accepted status and operational impact where decisions changed.

## 12. Required handoff
Recommend Phase 04 after role/store access foundations pass. Explain exact starting files/commands for the next agent, list unresolved questions and verification evidence, and provide the mandatory completion report.

## Required operating protocol (mandatory)
Before starting: read `AGENTS.md`, `IMPLEMENTATION_STATUS.md`, `HANDOFF.md`; read the complete preserved BRD at `docs/business/business-requirements.md`, relevant domain/architecture/security/database docs, and accepted ADRs; if the BRD is absent in a future checkout, request it rather than fabricate; inspect repository and Git status; compare actual implementation to task; verify dependencies, scope and risks. Resolve code/docs conflicts before edits.
During work: follow existing architecture, do not duplicate functionality or blindly overwrite; keep scope focused; no invented business/provider behavior, secrets, unnecessary dependencies or silent business/ADR changes; test critical rules; document behavior changes. If a decision is missing, record it with impact and ask.
Before finishing: review diff; run relevant tests, lint, typecheck/build; state tests not run; update `IMPLEMENTATION_STATUS.md`, `HANDOFF.md`, relevant docs and ADRs; never claim unrun tests passed or unfinished work complete.

## Mandatory completion report
Finish with: Task assigned; Work completed; Files created; Files modified; Database changes; API changes; Tests executed; Test results; Build results; Known issues; Unresolved decisions; Security considerations; Remaining work; Recommended next prompt.
