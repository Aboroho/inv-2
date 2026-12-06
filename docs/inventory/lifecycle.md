# Inventory lifecycle, costing and invariants

Source: preserved BRD §§2–4, 7–10 and 16, refined by confirmed user decisions. Domain analysis only; no stock schema or API exists yet.

## Inventory dimensions
Track variant-level stock movement by store/location and custody. Required states include store physical stock, reserved, available, transfer-in-transit, courier-held, returned-awaiting-inspection, damaged and unsellable. Avoid double counting: **reserved is an allocation overlay against eligible physical on-hand, not a separate location containing additional units.** Other custody states are mutually exclusive buckets.

For a variant/store, conceptual available stock is eligible sellable physical on-hand minus active reservations. Reservations are bounded by on-hand; cached balances reconcile to append-only movement history. Total business-owned stock sums each unique owned physical/custody bucket exactly once; reservations do not add quantity. The treatment of damaged/missing inventory for ownership/value is unresolved.

## Purchase receipt and business-wide weighted average
A purchase receipt is the confirmed event that physically adds received units at its actual receiving store and changes shared WAC for the affected variant. Each receipt records purchase reference, variant, qty, store, date, actor, source purchase cost and additional-cost evidence. Keep original purchase/receipt history; do not replace it with a mutable average.

For intuition only, if current eligible business inventory quantity is `Q`, carrying value `V`, and accepted receipt quantity/cost are `r` and `C`, then new WAC is `(V + C) / (Q + r)`. Use exact decimal arithmetic and owner-approved scale/rounding. Purchase receipt is shared across both store locations. Cost of delivered units is based on the shared business-wide variant WAC applicable under the approved costing timing; do not implement FIFO or store-level WAC.

Open valuation policy: BRD records unit purchase prices and “additional purchase expenses,” but not which components are capitalized, how allocated across variants/receipts, or when costs are final. Also decide which owned states form `Q/V` (including goods in transfer/courier/inspection), treatment of damaged goods, negative-stock prohibition, return re-entry carrying basis and retroactive cost changes before implementing exact computation.

## Reservation / order dispatch / delivery
- Create order reservation against one selected store for the complete order; atomically reserve all lines. It reduces available, not physical stock.
- Inventory must reject concurrent over-allocation with transactional locking/conditional updates/version checks. Reservation commands have stable idempotency and audit records.
- Full-order dispatch moves store sellable custody into courier custody. Partial dispatch is not part of current workflow. Courier booking alone is not proof of physical handover.
- Only employee-confirmed delivered quantities leave business-owned stock and qualify for completed sales/COGS. Courier tracking snapshots do not move stock or confirm delivery.
- A refused/not-delivered parcel stays in courier custody until physical return receipt; delivery return status cannot add destination/store units.

## Stock transfer lifecycle
1. Draft/request transfer for source, destination and variant lines (source != destination).
2. Approve/prepare under configured permission policy.
3. Dispatch movement decrements source-store on-hand and increments transfer-in-transit for actual dispatched amount.
4. Transit remains unavailable to both stores.
5. Destination employee physically receives and confirms qty; receipt movement decreases transit and increases destination-store on-hand.
6. Record partial receipt, shortage/overage/damage and resolve through authorized discrepancy action; never silently reconcile requested to received.

BRD statuses: Draft, Requested, Approved, Processing, Dispatched, Partially Received, Received, Completed, Canceled. Valid transition and approval details must be explicit. A transfer only relocates inventory; total business-wide quantity and WAC remain unchanged. Transfer creates no financial transaction (no purchase, sale, revenue, expense, profit or journal). A discrepancy/loss requiring write-off is a distinct approved stock adjustment, not a transfer valuation change.

## Returns and exchange stock
- Courier return observation moves no stock. Physical receiving at either store records actual location, order/line, variant/qty, actor/time and condition; it enters quarantined return-awaiting-inspection.
- Inspection outcomes include good/sellable, damaged, defective, missing and further inspection. Only inspected sellable qty is released to available at actual receiving store.
- Track carrying cost from original dispatch/return and make value re-entry/write-down a separate accounting decision. Whether returned sellable goods re-enter at historical dispatch cost or current business WAC is unresolved; do not invent.
- Exchange original and replacement lines are separate movements and linked through the exchange case. Replacement must reserve from one source store and may dispatch separately; no implied split-order fulfillment.

## Ledger event requirements
Each movement records variant, integer qty, event type, source/destination custody/store, source aggregate/line, actor, UTC time, reason, idempotency identity, and carrying-cost/value context where relevant. Movement rows are append-only in normal operation; corrections create linked compensating entries. Balance projections must be reproducible and regularly reconciled across store, transfer, courier and return custody. Auditing must distinguish booking, physical dispatch, delivered confirmation, return notification, physical receiving and inspection.
