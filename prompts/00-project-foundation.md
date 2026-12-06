# Phase 00 — Project foundation

## 1. Agent role
Act as a senior engineer/architect responsible for bootstrap and verify repository/toolchain: workspace, independently buildable next.js/nestjs apps, prisma/mysql config, env examples, health/openapi, lint/type conventions, docs/adrs and agent continuity. in this business management system. Deliver production-minded, testable work that continues the actual repository state; do not write a speculative greenfield replacement.

## 2. Required context files to read
`AGENTS.md`; `IMPLEMENTATION_STATUS.md`; `HANDOFF.md`; `docs/business/business-requirements.md` and relevant sections of `docs/business/business-rules.md`; relevant architecture/module, database/API/security/deployment docs; accepted ADRs; relevant app/package files and tests; this prompt. If BRD is still missing, ask for it and do not claim requirement coverage is complete.

## 3. Dependencies and prerequisites
Current branch and working tree reviewed; actual prerequisite state must be verified from status and code. For this phase, verify the previous dependent phase from `IMPLEMENTATION_STATUS.md`; stop or scope down if a blocker means unsafe assumptions would be required.

## 4. Exact scope
Bootstrap and verify repository/toolchain: workspace, independently buildable Next.js/NestJS apps, Prisma/MySQL config, env examples, health/OpenAPI, lint/type conventions, docs/ADRs and agent continuity.

## 5. Tasks to perform
Inspect actual repository; verify stable compatible Node/Next/Nest/Prisma/pnpm versions from registry/provider docs and pin lockfile; configure workspace/scripts; initialize or repair apps without overwriting user work; configure Prisma for MySQL without business models or migrations; add env examples, health liveness, Swagger for real route, validation and CORS baseline; create required docs and complete prompt library; verify clean install, builds, lint, typecheck, Prisma config/generation where feasible; document hosting facts/limits.

## 6. Business rules to respect
confirmed stack: Next.js, NestJS, TypeScript, Prisma, MySQL, REST/OpenAPI, pnpm monorepo. No fake data or business modules.
Also obey the conflict precedence and data-integrity/security rules in `AGENTS.md`.

## 7. Expected files/modules
All root configs; apps/web; apps/api; environment examples; docs; prompts; AGENTS/status/handoff/readme/contributing/changelog.
Inspect and extend the actual project paths; these are expected locations, not a command to overwrite existing files.

## 8. Testing requirements
workspace clean install and lockfile; API/web build, lint, typecheck; health route smoke; Prisma schema validate/generate without DB migration.
Run exact relevant checks available, and record commands/output summaries. Never fabricate a passing result when an environment prerequisite is missing.

## 9. Acceptance criteria
Both apps build independently and via workspace; commands work; actual tests/results recorded; docs explain limitations; no business workflows/schema.

## 10. Explicitly excluded tasks
Do not implement business schema, authentication, business workflows or fake integration. Do not claim a missing BRD was copied.
Do not silently expand scope. Record cross-phase dependencies as follow-up work.

## 11. Required documentation updates
Update root setup docs, architecture/hosting compatibility report, status, handoff, initial ADRs and prompt index. Ask for missing BRD. Update `IMPLEMENTATION_STATUS.md` and `HANDOFF.md`; include ADR proposed/accepted status and operational impact where decisions changed.

## 12. Required handoff
Phase 00 verification report; exact next prompt is Phase 01 after BRD arrives. Explain exact starting files/commands for the next agent, list unresolved questions and verification evidence, and provide the mandatory completion report.

## Required operating protocol (mandatory)
Before starting: read `AGENTS.md`, `IMPLEMENTATION_STATUS.md`, `HANDOFF.md`; read the complete preserved BRD at `docs/business/business-requirements.md`, relevant domain/architecture/security/database docs, and accepted ADRs; if the BRD is absent in a future checkout, request it rather than fabricate; inspect repository and Git status; compare actual implementation to task; verify dependencies, scope and risks. Resolve code/docs conflicts before edits.
During work: follow existing architecture, do not duplicate functionality or blindly overwrite; keep scope focused; no invented business/provider behavior, secrets, unnecessary dependencies or silent business/ADR changes; test critical rules; document behavior changes. If a decision is missing, record it with impact and ask.
Before finishing: review diff; run relevant tests, lint, typecheck/build; state tests not run; update `IMPLEMENTATION_STATUS.md`, `HANDOFF.md`, relevant docs and ADRs; never claim unrun tests passed or unfinished work complete.

## Mandatory completion report
Finish with: Task assigned; Work completed; Files created; Files modified; Database changes; API changes; Tests executed; Test results; Build results; Known issues; Unresolved decisions; Security considerations; Remaining work; Recommended next prompt.
