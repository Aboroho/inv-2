# Purchase receiving and inter-store transfer workflows

Source: preserved BRD §§3–4. Confirmed costing/transfer decisions: `business-rules.md` and ADR-003. This is domain workflow analysis, not a schema.

## Purchase and partial receiving

### Purchase facts
A Purchase groups supplier, purchase date, receiving store, notes, multiple variant lines, ordered quantity and unit source purchase price. It can also record additional purchase expenses. A PurchaseLine records ordered quantity, received quantity by receipts, outstanding quantity, and source-cost history. Receipts may arrive in multiple shipments and must reference the same purchase/line.

### Flow
1. Authorized staff create a purchase with supplier, destination receiving store, variant lines, ordered quantities, unit costs and additional-cost evidence.
2. Purchase is reviewed/confirmed under configured policy; creation itself does not increase physical inventory.
3. For each arrival, receiving employee records actual product/variant, received quantity, destination store, date, purchase ref, cost evidence and discrepancy.
4. In one transaction, create immutable receipt facts, Inventory receives only physically verified quantity at that store, update shared business-wide per-variant WAC, and create approved Finance source event. Idempotency prevents duplicate receipt.
5. Remaining ordered quantity stays outstanding until later receipt or explicit close/short/cancel resolution; retain every receipt and purchase batch cost.

### Invariants
- Cumulative received quantity is separately visible from ordered quantity; partial receipts are first-class.
- No stock addition for ordered-but-not-arrived goods.
- Receipt is assigned to actual physical receiving store.
- WAC is shared across both stores; do not compute store-specific cost. Purchase/receipt cost history remains available for audit even though COGS uses WAC.
- Additional expenses are captured, but allocation/capitalization is not determined. No presumed allocation to product cost.

## Inter-store stock transfer

### Flow
1. Authorized employee creates a request with source/destination store and variant quantities. Reject source=destination.
2. Approval/preparation proceeds through BRD status labels: Draft, Requested, Approved, Processing, Dispatched, Partially Received, Received, Completed, Canceled. Exact transition permissions may be configurable but must preserve history.
3. On physical dispatch, record actual shipped quantity and actor/time; atomically decrement source custody and increase in-transit custody.
4. Product remains in transit and unavailable at either store.
5. Destination employee records actual received quantity/condition at destination. Atomically reduce transit and add destination physical stock only for verified received quantity.
6. If dispatched and received quantities differ, retain an explicit discrepancy (short, damage, overage or unresolved) and route to authorized reconciliation. Do not set received quantity equal to shipped silently.
7. Close/cancel only when quantities and discrepancies have an explicit audited outcome.

### Confirmed financial invariants
- Transfer movements affect inventory location/custody only.
- Business-wide total quantity and variant weighted average do not change from transfer.
- No purchase, sale, revenue, expense, profit, cash/bank or journal transaction is generated for a mere transfer.
- A separate confirmed loss/write-off/adjustment is not the transfer itself and requires its own reasoned inventory/financial policy.

## Open policy points
- Supplier terms/invoice/payable and whether initial purchase creation triggers any accrual entry.
- Allocation/capitalization and timing of additional purchase expenses.
- Over-receipt, supplier substitution, defective-on-arrival and purchase cancellation after partial receipt.
- Approval thresholds, transfer requester/approver separation, transit SLA, lost/damaged transfer resolution and whether discrepancy can be written off or must be returned.
- Cost/value handling for discrepancy, damage and purchase price corrections.
See decision register for exact impact and recommendations.
