# Order and fulfillment lifecycle

Source: preserved BRD §§6–9, 10 and system rules in §16. This lifecycle combines those requirements with confirmed decisions; state names listed by BRD remain source labels, while exact transition matrix/permissions require implementation design. No order workflow is implemented yet.

## Order aggregate and creation
An Order has customer/contact snapshot, order date/source, assigned salesperson, notes/shipping, discounts/packaging/COD inputs, one selected fulfillment Store and multiple immutable OrderLines. Each line snapshots variant/SKU identity, quantity, selling price, line discount and relevant product label. Sources include Facebook, Website, Physical Store and Other (BRD). A reusable Customer profile can link several orders; later profile edits do not silently rewrite prior order snapshot.

BRD main order statuses are Pending, Confirmed, Processing, Ready for Dispatch, Dispatched, Delivered, Partially Delivered, Returned, Canceled, On Hold. These are requirements/examples for configurable status handling, not permission to collapse distinct stock/delivery facts into one status.

## Reservation and pre-dispatch edit
1. Employee reviews all lines and chooses one store for the complete order. UI may show availability in both stores; allocation can use only the selected store.
2. Backend atomically checks available stock and reserves every line from that store. If any line cannot be reserved, reject the whole allocation (do not split order or reserve a partial subset silently).
3. Reservation reduces store sellable availability but does not remove physical on-hand quantity or change total owned quantity/value.
4. Before dispatch, authorized employees may edit customer, lines, quantities, price and other permitted order details. Apply edits with version/concurrency check, recalculate reservation delta and retain actor/time/reason/history.
5. Cancellation/release is explicit and idempotent. Reservation expiry, whether draft orders reserve and status/approval transitions remain to be decided.

## Complete dispatch and courier handover
- Partial dispatch is not supported. Dispatch only the complete order allocated to its one store; do not mark some lines as dispatched and release the rest through current workflow.
- Dispatch records employee/time, order-to-parcel association and store-to-courier inventory custody movement. It is not a delivery, sale or COGS event.
- Booking and physical handover are distinct concepts. Bulk provider booking can partially succeed across different orders; successful bookings remain preserved if others fail. The exact moment of inventory handover is determined by physical dispatch confirmation, not merely booking response.
- Courier snapshots/statuses are independent from internal order statuses and never assert product-level delivered/returned quantities.

## Product-level delivery outcome
For each OrderLine retain ordered, delivered, returned, outstanding quantities and delivery outcome (BRD §7–9). Employee confirms actual products manually, with date/actor/notes. Confirmation must be repeat-safe and correction must be auditable.

Confirmed rule: only quantities that are actually confirmed delivered are completed sales and have COGS recognized. Partial delivery is supported; an order with different line results cannot be treated as wholly delivered or wholly returned. Dispatched but not delivered product remains courier-held inventory. Delivery confirmation moves the confirmed quantity out of business-owned stock and triggers applicable automatic accounting posting under approved Finance mappings.

### Quantity semantics requiring clarification
BRD examples mix quantity outcomes: one ordered unit, zero delivered, one “returned”; another line ordered two, one delivered and one “returned.” It is unclear whether “returned” includes initial refusal/not accepted (never delivered), subsequent return after customer acceptance, or return-to-sender while parcel is still with courier. Do not invent arithmetic. Model distinct operational facts at minimum: confirmed delivered quantity; refused/not-accepted quantity; subsequent customer-return quantity; return-to-sender expectation; physically received quantity; inspected sellable/damaged quantity. Owner must define whether report field `returned` means one or several of these and the invariant relating total quantities. See `OPEN-DECISIONS.md`.

## Post-dispatch correction
After dispatch, ordinary order edit is not allowed to mutate historical lines or reservation. Corrections use explicit permission-checked, reasoned correction or reversal record with actor, timestamp and linkage to original event. If accounting was posted, correct through Finance reversal/adjustment, not destructive update.

## Return receiving and inspection
Courier return status is only a provider observation and an expectation. On actual parcel arrival, an employee records return case, original order/line, variant/quantity, actual receiving store (either store), date/employee, condition, inspection result and notes. Returned stock enters return-awaiting-inspection custody. Only an approved good/sellable inspected amount moves to available inventory at the store that physically received it. Damaged/defective/missing/under-inspection quantities stay unavailable and require separately auditable disposition. Return arrival and inspection can occur later than the courier status.

A post-delivery consumer return and a refused/unaccepted delivery have different revenue/refund/custody implications; their financial and quantity treatment is open. Preserve original delivery and order facts regardless.

## Exchange
An Exchange links original order/line, original product/variant and quantity, replacement variant/quantity, replacement source store, return receiving store, status, employee, and additional amount payable/refundable (BRD §10). Original product return and replacement product dispatch use independent inventory movements. Replacement can be dispatched separately and must have separate booking/tracking. Do not add returned original stock to available until physical receipt and inspection. Need owner policy for whether replacement reserves on exchange approval, whether exchange is allowed before/after original delivery, price difference/fees, refund or cash collection and revenue/COGS correction.

## Accounting boundary
- Reservation/order confirmation/booking/dispatch alone does not recognize sale/COGS.
- Delivered line quantity triggers sale/COGS recognition in accrual accounting, with exact account/event mapping in `docs/accounting/event-posting-architecture.md`.
- Courier settlement is a later finance/reconciliation workflow; it does not create a duplicate customer order or reset delivery state.
- Return/exchange physical inventory and financial correction are separate events; no posting policy is implied beyond delivered-only recognition and audit requirements.
