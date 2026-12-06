# Contributing

## Before changes
Follow `AGENTS.md` exactly. Read current status/handoff, relevant BRD/domain rules, architecture docs and accepted ADRs; inspect the repository and Git status before editing. Confirm the assigned feature is not already implemented. For material ambiguity, open a decision record and ask rather than guessing.

## Workflow
1. Work only within the assigned prompt/phase and current branch.
2. Prefer incremental changes and focused commits/diffs; do not overwrite existing work blindly.
3. Keep applications independently buildable. Web uses documented HTTP APIs; API owns business policies and authorization.
4. Add validation, authorization and tests alongside behavior. Use DB transactions/idempotency for critical work; use Prisma Decimal for financial values.
5. Update API docs only to describe real routes. Never claim external integration behavior without official documentation and tested evidence.
6. Update relevant docs, ADRs, `IMPLEMENTATION_STATUS.md` and `HANDOFF.md` before finishing.

## Verification
Run relevant tests plus `pnpm lint`, `pnpm typecheck`, and `pnpm build` where applicable. Record exact commands and truthful results. For DB changes, review migration SQL and test against a disposable development DB if available. Do not apply destructive changes to production or create migrations without documenting impact and obtaining required review.

## Security and data
Never commit `.env`, secrets, customer data or production dumps. Backend authorization is mandatory even if navigation is hidden in the UI. Preserve historical stock and posted finance records; use explicit corrections/reversals, not silent overwrites. Use UTC timestamps consistently and decimal monetary types.

## Pull request / completion notes
Explain intent, scope, design and tradeoffs; list DB/API changes; state tests/builds and limitations; note unresolved decisions and deployment/security impact. Follow the mandatory completion-report fields in `AGENTS.md`.
