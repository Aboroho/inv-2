# Business rules and requirement provenance

## Sources and precedence
- `docs/business/business-requirements.md` is the **primary business requirements source** and a byte-for-byte preserved copy of the original attachment `BRD.txt`, supplied 2026-12-06 UTC (SHA-256: `1466dd19f256254a29af24b619299f29c54401c17e419856b75182c6b4d00dbf`). Do not edit its wording in place; approved clarifications belong in this file and `docs/business/decision-reconciliation.md`.
- User-confirmed decisions in the initial project instruction and follow-up clarification are authoritative where they differ from BRD details.
- Priority: explicit confirmed user decisions > latest user-approved clarification > preserved BRD > accepted ADR > technical recommendation.
- Keep confirmed decisions, BRD requirements, technical design recommendations, assumptions and open questions visibly separate.

## Confirmed user decisions
### Business and fulfillment
- Two independent physical stores, each with separately managed inventory; stock transfers are supported.
- Every complete customer order is fulfilled by one store only. Orders are not split across stores. Partial delivery is supported; partial dispatch is not part of the current workflow.

### Inventory and costing
- Inventory costing is a **business-wide weighted average per product variant**, shared across both stores; never store-specific WAC.
- Purchase receiving updates the shared variant average. Preserve individual purchase, receipt, cost inputs and movement history.
- Inter-store transfers only change custody/location. Dispatch reduces source-store stock and creates transfer-in-transit; destination stock increases only after receipt. Transfer does not change aggregate business inventory quantity, WAC or create purchase, sales, revenue, expense, profit or other financial transactions.
- Distinguish physical store stock, reserved, available, transfer-in-transit, courier-held, return-awaiting-inspection and damaged/unsellable. Reservations are commitments against physical on-hand, not separate additional owned quantity. Dispatch moves custody; only confirmed delivered quantity is completed sale/COGS. Returned units become available only after physical receipt and successful sellability inspection.

### Delivery, returns and exchanges
- Track ordered, delivered, returned and outstanding quantities and delivery outcomes at order-line level. Courier tracking is distinct from internal order status. Courier return signal is not physical receipt.
- Orders may be edited before dispatch; post-dispatch corrections are controlled and audited. Never overwrite historical inventory, delivery or posted financial facts silently.
- Exchange original and replacement products have independent inventory movements and remain linked to original order; replacement may dispatch separately (BRD).

### Courier
- Initial courier is Steadfast. Required integrations include **both booking/tracking API and Payment ID settlement API**.
- Employee enters one Payment ID; backend fetches associated order settlement records and matches by internal Order ID. One payment can contain multiple orders; unmatched items must be identifiable.
- Re-fetch/sync must be idempotent and not duplicate financial transactions. Preserve original API response and previous fetched snapshots. Keep providers modular and credentials out of source.
- No endpoint, auth, payload or status mapping may be invented. Verify official current Steadfast documentation during implementation.

### Accounting and technology
- Full double-entry accounting, BDT base currency, July–June financial year and accrual method.
- Automatically generate journals for applicable business transactions. Manual journal entries are restricted to authorized Admin or Accountant users. Every posted entry balances; posted history is auditable and corrected by explicit adjustment/reversal. Never use JavaScript floating point for monetary amounts.
- Confirmed stack: TypeScript, Next.js frontend, NestJS API, Prisma ORM, MySQL; REST/OpenAPI. Modular monolith, API-first; frontend communicates with backend HTTP API, never DB directly.
- Initial hosting target: Hostinger Business Web Hosting (shared hosting), with separate Node.js web/API apps and MySQL; retain provider portability and do not require Redis, Docker, inbound WebSockets or permanent workers.

## Key BRD requirements not overridden
The preserved BRD remains the source for products/variants/categories and SKU, suppliers and partial purchase receiving, customer history, multi-line orders and order inputs, configurable operational statuses, courier bulk booking/tracking, manual product-level delivery confirmation, physical return inspection, exchanges, Payment ID settlement and adjustments, expenses, employee records/attendance/salary, reports, dashboards, activity history and application menu. See source sections 1–18.

## Reconciliation and open questions
`docs/business/decision-reconciliation.md` explains deliberate differences between BRD language and confirmed decisions. `docs/decisions/OPEN-DECISIONS.md` contains only policies still needing owner clarification; the BRD-source-missing question is resolved. Do not treat a technical proposal as a business decision.
