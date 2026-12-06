# Phase 13 — Frontend shell and design system

## 1. Agent role
Act as a senior engineer/architect responsible for build accessible responsive next app router shell, authentication guard integration, navigation, reusable ui and api client. in this business management system. Deliver production-minded, testable work that continues the actual repository state; do not write a speculative greenfield replacement.

## 2. Required context files to read
`AGENTS.md`; `IMPLEMENTATION_STATUS.md`; `HANDOFF.md`; `docs/business/business-requirements.md` and relevant sections of `docs/business/business-rules.md`; relevant architecture/module, database/API/security/deployment docs; accepted ADRs; relevant app/package files and tests; this prompt. If BRD is still missing, ask for it and do not claim requirement coverage is complete.

## 3. Dependencies and prerequisites
Phase 00 verified foundation; user supplies original BRD; complete and accepted Phase 01 domain/module model. For this phase, verify the previous dependent phase from `IMPLEMENTATION_STATUS.md`; stop or scope down if a blocker means unsafe assumptions would be required.

## 4. Exact scope
Build accessible responsive Next App Router shell, authentication guard integration, navigation, reusable UI and API client.

## 5. Tasks to perform
Read actual API contracts and auth model; use configured API origin and typed fetch/error handling; implement layout/route groups, session integration via approved mechanism, permission-aware navigation, accessible design tokens/components, loading/error/empty patterns and form validation conventions; no database import.

## 6. Business rules to respect
Frontend is not security boundary; backend auth; responsive for store operation; no localhost hardcode in production-facing code.
Also obey the conflict precedence and data-integrity/security rules in `AGENTS.md`.

## 7. Expected files/modules
apps/web app/layout, route groups/components/lib API-client, design docs and tests.
Inspect and extend the actual project paths; these are expected locations, not a command to overwrite existing files.

## 8. Testing requirements
Build/typecheck/lint; component/API client tests; accessibility keyboard/labels, auth expiration and API error states.
Run exact relevant checks available, and record commands/output summaries. Never fabricate a passing result when an environment prerequisite is missing.

## 9. Acceptance criteria
Independent web build; API failures handled; accessible consistent shell; API client calls documented paths only.

## 10. Explicitly excluded tasks
Do not implement business modules/screens not in scope or duplicate server business rules.
Do not silently expand scope. Record cross-phase dependencies as follow-up work.

## 11. Required documentation updates
Update frontend architecture, status/handoff; document component conventions. Update `IMPLEMENTATION_STATUS.md` and `HANDOFF.md`; include ADR proposed/accepted status and operational impact where decisions changed.

## 12. Required handoff
Recommend Phase 14. Explain exact starting files/commands for the next agent, list unresolved questions and verification evidence, and provide the mandatory completion report.

## Required operating protocol (mandatory)
Before starting: read `AGENTS.md`, `IMPLEMENTATION_STATUS.md`, `HANDOFF.md`; read the complete preserved BRD at `docs/business/business-requirements.md`, relevant domain/architecture/security/database docs, and accepted ADRs; if the BRD is absent in a future checkout, request it rather than fabricate; inspect repository and Git status; compare actual implementation to task; verify dependencies, scope and risks. Resolve code/docs conflicts before edits.
During work: follow existing architecture, do not duplicate functionality or blindly overwrite; keep scope focused; no invented business/provider behavior, secrets, unnecessary dependencies or silent business/ADR changes; test critical rules; document behavior changes. If a decision is missing, record it with impact and ask.
Before finishing: review diff; run relevant tests, lint, typecheck/build; state tests not run; update `IMPLEMENTATION_STATUS.md`, `HANDOFF.md`, relevant docs and ADRs; never claim unrun tests passed or unfinished work complete.

## Mandatory completion report
Finish with: Task assigned; Work completed; Files created; Files modified; Database changes; API changes; Tests executed; Test results; Build results; Known issues; Unresolved decisions; Security considerations; Remaining work; Recommended next prompt.
