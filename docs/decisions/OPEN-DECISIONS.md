# Open decision register

This is the authoritative list of unresolved business policies and external deployment/API verification items. The recommendations and full alternatives are in [`BUSINESS-POLICY-REVIEW.md`](BUSINESS-POLICY-REVIEW.md). Recommendations are **not approvals**. Confirmed decisions are not open.

## Priority key
- **P0 — owner review/approval required before Phase 02 database schema design begins:** materially affects core entities, quantity constraints, valuations, relationships, financial precision or posting identity.
- **P1 — approve before the corresponding workflow schema/API is finalized:** generic schema design may proceed only after owner reviews the policy brief and explicitly accepts the boundary.
- **P2 — safe to defer to listed later phase:** no core business-schema blocker; verification must happen before implementing the affected feature/deployment.

## Unresolved items

| ID | Title | Decision still required | Priority / owner / status |
|---|---|---|---|
| OPEN-001 | Additional purchase costs in WAC | Which additional purchase expenses are capitalized; direct vs shared-cost allocation basis; late invoices/corrections. See review §OPEN-001. | **P0** — Business owner + Accountant; pending owner approval before Phase 02 cost model. |
| OPEN-002 | WAC custody scope and return valuation | Which still-owned states enter WAC quantity/value; damage/missing treatment; how inspected sellable returns affect the shared average. Confirmed WAC and transfer neutrality are not in question. See §OPEN-002. | **P0** — Business owner + Accountant; pending approval before valuation/return schema. |
| OPEN-003 | Delivery/refusal/return quantity semantics | Separate initial refusal, post-delivery customer return, courier return signal, physical receipt and inspection; define line quantity equation and displayed “returned” total. See §OPEN-003. | **P0** — Business owner + Sales/Courier; pending before order/delivery/return schema. |
| OPEN-004 | Exchange relationship and payment boundary | Approve high-level relation for original order, return, replacement fulfillment/store, and additional amount/refund. Detailed exchange eligibility/fees may be decided before Phase 08. See §OPEN-004. | **P0 (aggregate)** / **P1 (commercial detail)** — Business owner + Accountant; pending before schema begins. |
| OPEN-005 | Decimal precision, chart and journal control detail | Approve transaction and unit-cost precision/rounding for BDT before numeric columns. Account codes/opening balances, period close/reopen and detailed approval process can be set before posting. BDT, July–June, accrual and Admin/Accountant manual journal restriction remain confirmed. See §OPEN-005. | **P0 (precision)** / **P1 (chart/control detail)** — Business owner + Accountant. |
| OPEN-006 | Order economics and accrual mapping | Define discount/shipping/packaging/COD/tax and partial-delivery allocation; reconcile BRD §12 cash-received profit illustration with confirmed accrual and delivered-only revenue/COGS. See §OPEN-006. | **P0** — Business owner + Accountant; pending before order/finance schema and posting. |
| OPEN-007 | Courier settlement cardinality and discrepancy policy | Confirm multiple Payment IDs/partial allocations per order, corrections/removals, bank evidence, manual match/adjustment approval, and reconciliation behavior. Payment ID batch-to-many-orders, Order ID matching, snapshots and idempotency are confirmed. Official wire facts remain separate. See §OPEN-007. | **P0 (relationships/idempotency)** / **P1 (cash reconciliation detail)** — Business owner + Accountant; pending. |
| OPEN-008 | Supplier invoice/payable lifecycle | Decide whether supplier invoices/payments are captured; receipt accrual/GRNI vs invoice trigger, matching and deposits/terms. Partial physical receiving is confirmed. See §OPEN-008. | **P0** — Business owner + Accountant/Purchase lead; pending before procurement/finance schema. |
| OPEN-009 | Stock adjustment and discrepancy controls | Set negative-stock policy, adjustment reason/authorization and approval/segregation, and transfer shortage/loss resolution. Custom permissions/store scope remain confirmed. See §OPEN-009. | **P0** — Business owner + Store managers; pending before Inventory schema. |
| OPEN-010 | Order identifier and reservation lifecycle | Choose display Order ID/sequence, duplicate-channel handling, draft reservation, expiry/release and transition permissions. One-store fulfillment, partial-delivery/no-partial-dispatch and delivered-only accounting remain confirmed. See §OPEN-010. | **P1** — Business owner + Sales; before final order/reservation schema and Sales API. |
| OPEN-011 | Employee grant matrix, payroll and salary privacy | Set exact default permissions/cross-store approvals and sensitive-field access; set attendance/leave/pay cycles, advances/deductions, statutory and payroll approval rules. Individual account/custom grants/store access and Admin/Accountant manual journal restriction are confirmed. See §OPEN-011. | **P1 (grant/PII controls before production auth)** / **defer payroll policy to Phase 12** — Business owner + HR/Accountant. |
| OPEN-012 | Privacy and retention | Set retention, deletion/redaction, export/access and backup/audit retention periods. Historical business records must remain traceable. See §OPEN-012. | **P2** — Business owner; before production data/retention workflows. Apply minimization and restrictive archival now. |
| OPEN-013 | Hostinger account capability verification | Confirm account-specific Node version, monorepo build/start/env, process/CPU/memory, MySQL connection and cron limits. Hostinger Business target is confirmed. See §OPEN-013. | **P2** — Deployment owner; staging/Phase 17 prerequisite. |
| OPEN-014 | Official Steadfast API contract | Research official current booking, tracking and Payment ID settlement docs: endpoints, auth, fields, stable IDs, limits, retries/status. Provider and required integrations are confirmed; wire contract is not. See §OPEN-014. | **P2 for schema / mandatory before Phase 09–10 implementation** — Courier integration owner. Never invent API behavior. |

## Confirmed decisions — not unresolved
- Complete original BRD supplied and preserved as `docs/business/business-requirements.md`.
- Two independent physical stores; one store fulfills each entire order; partial delivery yes, partial dispatch no.
- Steadfast initial provider with both booking/tracking and Payment ID settlement requirements.
- Business-wide weighted average cost per variant shared across stores; no store-specific average.
- Inter-store transfers affect inventory location only and create no financial transaction; preserve aggregate quantity and shared WAC.
- Full double-entry, BDT, July–June financial year, accrual, automatic applicable journals, manual journals restricted to authorized Admin/Accountant.
- Hostinger Business Web Hosting initial environment; Next.js, NestJS, Prisma, MySQL; modular monolith and API-first.

## Phase 02 gate
**Do not begin Phase 02** until the owner has reviewed [`BUSINESS-POLICY-REVIEW.md`](BUSINESS-POLICY-REVIEW.md) and answered/approved the P0 recommendations (OPEN-001–OPEN-009, with the split details shown above). The Phase 02 agent must then update this register and `business-rules.md` with user-approved answers. P1/P2 items can remain open only where the policy brief explicitly states that a generic, non-committal model is safe; do not silently guess.
