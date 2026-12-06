# Domain workflows, invariants and module interaction

This is the Phase 01 business/process model, not executable state-machine or API design. The source requirements are `docs/business/business-requirements.md`; confirmed overrides are in `docs/business/business-rules.md` and `decision-reconciliation.md`. Suggested statuses are labeled as candidate; no business API/schema is implemented.

## 1. Catalog and store setup
1. Authorized staff maintain categories, products, images/descriptions, active state and product variants/SKUs.
2. Each sellable size/color combination is an independently identified variant; variants are not interchangeable.
3. Store setup establishes two distinct stock locations and employee/store access. Catalog archival must not remove identity referenced by old purchases/orders/movements.

## 2. Purchase and partial receiving lifecycle
**Source BRD:** §4; fields include supplier, purchase date, multiple variant lines, ordered quantities, unit purchase prices, additional purchase expenses, notes and receiving store. Multiple shipments/receipts and remaining quantity are required.

```text
Purchase draft -> confirmed/ordered (exact statuses unresolved)
  -> Receipt 1 (physical qty per line, destination, employee, date, cost evidence)
  -> remaining qty stays outstanding
  -> further receipts associated with same purchase
  -> completed/closed, cancelled, or discrepancy workflow (policy unresolved)
```

- Creating/confirming a purchase is not itself a stock increase. Only physically received quantity moves into receiving store stock.
- Every receipt is immutable evidence of what arrived and at what source cost; partial receipt leaves outstanding ordered quantity.
- Receipt use case calculates updated business-wide weighted average for each affected product variant and creates an Inventory movement. Update is atomic/idempotent under concurrent receipts.
- Keep individual purchase-batch and receipt costs for traceability, but use WAC—not FIFO or store-specific cost—for valuation and delivered COGS.
- Receipt may include additional purchase expenses per BRD; whether they are capitalized/allocated into WAC, and how, remains open. Do not choose an allocation silently.
- Supplier payable/payment status, over/short receipt, cancellation after receipt and invoice matching need clarified policy.

## 3. Inventory and costing lifecycle
Inventory maintains a ledger of custody transitions, with a balance projection reconciled from movements. A reservation is an allocation overlay against sellable on-hand stock, not an extra physical custody bucket.

Candidate quantities for variant `v` and store `s`:
- `available(s,v) = eligible sellable physical on-hand(s,v) - active reservations(s,v)`.
- Active reservations cannot exceed eligible store on-hand; reserve/update uses conditional atomic writes/locking so simultaneous requests cannot oversell.
- Business-owned quantity is the sum of actual units in all mutually exclusive custody buckets (store stock, transfer transit, courier custody, return awaiting physical inspection, other explicitly owned locations); reservation is not added again. Delivered/sold units leave owned inventory at confirmation. Exact treatment/write-down for damaged or missing property is open.
- Every ledger event carries source aggregate/event key, variant, integer quantity, from/to location or custody, timestamp, actor, idempotency and applicable cost context. Cache can be rebuilt/reconciled.

WAC is business-wide, per variant. Conceptually, after an approved receipt with quantity `r` and recognized unit cost `c`, `new_average = (current_inventory_value + r*c) / (current_eligible_business_owned_quantity + r)`. This describes the weighted-average principle, not a full accounting policy: exact quantity/value eligibility across transit/courier/quarantine/damaged states, cost allocation, precision, rounding and return valuation require decisions in `OPEN-DECISIONS.md`. Monetary calculations must use exact decimal types.

## 4. Stock transfer lifecycle
**BRD statuses:** Draft → Requested → Approved → Processing → Dispatched → Partially Received → Received → Completed; Canceled is listed. Preserve these source labels in reports/config if used, but define allowed transitions and authorization in implementation.

```text
Draft/request (source != destination; variant/qty lines)
  -> approve/prepare
  -> dispatch: source custody decreases; exact dispatched qty enters transfer-in-transit
  -> transit: cannot be available at either store
  -> destination physical receive: recorded qty moves to destination custody
  -> discrepancy/reconciliation if dispatched != received
  -> completed/canceled through explicit audited action
```

- No destination availability until physical receiving/confirmation.
- For each variant: transfer dispatch decreases source on-hand and increases transit by same quantity; receipt decreases transit and increases destination by physically confirmed quantity. Business-wide quantity and WAC remain unchanged throughout. Never create a journal, purchase, sale, expense, revenue or profit transaction for mere transfer.
- Record requested, approved, dispatched and received quantities independently; discrepancies/loss cannot be hidden by marking the request completed. Short/missing/damaged-in-transit resolution and reversal/replacement path is open.
- Reject same-store transfers; prevent transfer dispatch beyond eligible available source units and duplicate dispatch/receipt.

## 5. Order creation, reservation and editing lifecycle
**BRD:** multi-line orders; channels Facebook, Website, Physical Store, Other; customer snapshot/contact, salesperson, order date/notes, shipping, discounts, packaging and COD inputs; choose one store; show both store availability but do not split order.

```text
Draft/review -> validate customer + line snapshots + one store + price totals
  -> atomic reserve all line quantities at that store
  -> confirmed/processing/ready-for-dispatch (internal status is configurable)
  -> pre-dispatch edits through versioned command that reconciles reservations
  -> cancel/release only under allowed policy
```

- Reserve all required order lines at the selected store atomically. If any line is unavailable, do not partially reserve or silently source another store; return clear conflict. Whether draft orders hold reservation and for how long needs clarification.
- Store allocation applies to complete order. UI may show both stores for choice; only one store's availability is allocated.
- Pre-dispatch edits to customer, lines, quantities, prices, discount, shipping/packaging and other allowed fields must preserve audit and reservation consistency. Lock/version checks prevent competing edits.
- After dispatch, no ordinary edit of historical line/price/quantity. Corrections are authorized, reasoned adjustment/reversal records.
- Order creation/reservation alone is not completed sale/COGS. Accounting recognition follows confirmed delivered quantity under accrual framework and approved account mappings.

## 6. Dispatch and courier booking lifecycle
1. Complete order is prepared/checked; partial dispatch is not allowed.
2. Authorized staff selects one or many ready orders for a bulk Steadfast booking submission after reviewing contact/address/COD/parcel data.
3. Network request executes outside DB transaction; request attempt has idempotency/correlation information based on verified provider contract.
4. Persist each per-order booking result. A successful order/parcel remains recorded when another bulk item fails. Failed items are repairable/retryable without duplicating successful booking.
5. Link provider parcel/consignment ID with internal order. Dispatch confirmation creates store-to-courier custody movement and records actor/time; exact business sequence between booking and physical handover is an open workflow question.
6. Tracking fetches append provider snapshots; map status only from verified official docs. Tracking status is not internal order completion, not line delivery confirmation, and not physical return receiving.

No courier endpoint/schema/auth behavior is specified in this analysis. Confirm the current official Steadfast docs during phase 09.

## 7. Delivery confirmation, returns and exchanges
Details are in `docs/business/order-lifecycle.md`; the operational split is:
1. Courier holds dispatched units. Provider tracking observations are stored independently.
2. Employee confirms actual delivered and undelivered/returned quantities per order line with notes and actor/time. Confirmation is idempotent; quantity corrections are explicit and audited.
3. Only confirmed delivered quantity leaves business-owned stock and is eligible for sale/COGS posting. Partial delivery is supported; overall order is not collapsed to delivered/returned if line outcomes differ.
4. A provider return event marks parcel/units as expected/returning, not received. On actual arrival at either store, employee records physical receiving at that actual store and moves stock into quarantine/inspection.
5. Inspection outcome is good/sellable, damaged, defective, missing or further inspection (BRD). Only explicitly approved sellable quantity moves to available stock. Damaged/defective/missing outcomes need valuation and accounting treatment.
6. A later exchange links original order/line, returned original quantity, replacement variant/quantity, source store, return receiving store, employee and payable/refundable amount. Original return and replacement dispatch are separate stock movements; replacement may ship separately. No exchange may erase original sale/delivery history.

**Quantity ambiguity to resolve:** BRD example records one line ordered 1, delivered 0, returned 1 while another example has ordered 2, delivered 1, returned 1. This may use “returned” for refusal/not-delivered units. It does not clarify how to distinguish (a) refused at first delivery and still in courier custody, (b) delivered then later customer return, and (c) returned-to-sender but not physically received. Keep these events and measures separate; define line arithmetic and accounting recognition with owner before schema/API.

## 8. Payment ID settlement lifecycle
**BRD:** staff enters Payment ID only; one Payment ID can contain multiple order-wise amounts, charges, deductions and net payable. Re-fetch shows changes; raw prior data retained; unmatched references reviewed; adjustments are separate and reasoned.

```text
Employee enters Payment ID + optional notes
  -> fetch provider data (outside DB transaction)
  -> preserve immutable raw snapshot + fetch metadata
  -> normalize lines and totals using verified provider contract
  -> match each line only by internal Order ID evidence
  -> classify matched / unmatched / ambiguous / changed
  -> idempotently update order settlement projection and Finance reconciliation
  -> review exceptions/manual adjustment with actor/reason
  -> refetch creates another snapshot; diff and apply only idempotent changes
```

- A Payment ID is a batch, not an order; multiple lines may settle multiple internal orders.
- Do not create new customer orders from settlement records. Unmatched/ambiguous records remain separate for review; no fuzzy auto-match.
- Preserve each original response and prior normalized snapshot. Store fetched time and identity, not just overwrite latest values.
- Enforce unique provider/payment/source-line identity and unique finance posting source keys. Duplicate fetch does not duplicate a cash receipt, fee expense or other journal.
- Order may have multiple payment allocations when necessary (BRD §16); relationship of partial payments, multiple Payment IDs, reversals, late corrections and reconciliation balances needs clarification.
- Settlement gross collection, fees, returns, deductions and net payable must reconcile to payment-level total per provider contract. Exact difference treatment / bank deposit evidence and posting accounts are open.

## 9. Accounting event and posting lifecycle
Finance is sole owner of journal generation, account/period checks and balanced posting. Domain modules provide immutable source facts and an idempotency key; no module writes journal lines directly.

| Business event | Domain evidence | Accounting treatment boundary |
|---|---|---|
| Order created/reserved/edited | Order + reservation | No completed sale/COGS merely for reservation. Any deposit/payment recognition requires approved payment policy. |
| Purchase receipt | Receipt + accepted cost | Automatic posting required where financially applicable; inventory asset/cost and payable/clearing account mapping, capitalization of additional costs and supplier invoice timing need approval. |
| Inter-store transfer | Transfer dispatch/receipt movements | **No financial transaction** by confirmed decision; stock location and carrying cost only. |
| Courier dispatch | Dispatch and courier custody movement | No revenue/COGS solely on dispatch; inventory remains owned unless later delivery confirmed. |
| Confirmed delivered quantity | Employee-confirmed delivery line | Trigger automatic delivered-sales recognition and related COGS for delivered units under accrual accounting; exact order price allocation, shipping/discount/tax/packaging/receivable account mapping remains open. |
| Courier Payment ID settlement | Provider snapshot + matched order lines | Reconcile customer collection, courier charges/deductions and net payable; do not assume gross/net accounts until verified business policy and provider contract. Automatic applicable journal is idempotent. |
| Return/exchange after delivery | Return/inspection/exchange records | Physical stock release only after receipt/inspection; revenue/COGS reversals, returned-cost basis and refund/receivable adjustment require approved policy. |
| Expense/payroll | Authorized expense/payroll evidence | Automatic journal to approved category/liability/cash account; use source identity and preserve adjustment history. |
| Manual journal | Admin/Accountant command | Explicitly permission-restricted; balanced, period-controlled, reasoned and audited. |

For business-critical synchronous postings, preferred is one application transaction coordinating source event, stock movement and journal/outbox record using same database transaction. If a downstream operation must be retried asynchronously (provider call/notification), use an outbox/job and unique source key; a finite DB-backed scheduler can retry, no permanent worker. Any transient pending-posting state must be visible and reconcilable; it must never be counted twice or silently omitted.

## 10. Employee activity and permission lifecycle
- Employee profile persists across departure; employee actor IDs on historical records remain resolvable.
- User account is individual and linked to employee; disabled employee/account cannot authenticate, but their historical activity remains.
- Configurable roles/permissions are action-based. Store scope is a separate policy dimension (assigned store(s), cross-store/business-wide privileges). A user may legitimately work across both stores (BRD §13.3); do not hard-code “one employee = one store” or rely on role labels alone.
- Each use case checks permission and store scope at backend; reports and nested IDs are also scoped. Default deny. Important actions record actor, timestamp, action, source entity, reason/change snapshot as appropriate.
- BRD lists illustrative roles and tasks, including salesperson, inventory staff, store manager, accountant and administrator. Confirm exact default grant matrix, cross-store approval and segregation of duties. Manual journals are only authorized Admin or Accountant per confirmed decision.
- Attendance, leave, monthly salary, advances/deductions and salary payments are records; exact calculations, approval, statutory rules and payroll posting are unresolved.

## Cross-module invariants
- Store assignment is fixed for whole customer order; partial delivery changes line outcomes, not fulfillment store.
- Stock ledger is sole movement history; balance snapshots are derivable and reconcilable; reservation overlay never double-counts custody.
- Each unit is only in one custody bucket at a time. No availability in destination before transfer receipt or for returns before inspection.
- Business-wide WAC per variant is the valuation basis; receiving is the only confirmed average-changing event so far; inter-store movement is average-neutral.
- Courier provider status cannot produce internal delivered quantity or stock receiving without staff/product-level confirmation.
- External repeated requests and scheduled processing must be idempotent by source identity; transaction boundaries prevent duplicate stock/journals.
- Finance journals balance and posted entries are immutable; correction uses reversal/adjustment.
- No accepted business requirement may be silently dropped when status names are configured or reports are designed.

## Domain-analysis exit
A candidate module model and source traceability are established. Open decisions listed in `docs/decisions/OPEN-DECISIONS.md` constrain exact schema/policy choices but do not invalidate confirmed boundaries. Phase 02 should begin with schema-impact review and owner clarification of critical costing, delivery-return quantity and finance mapping policies.
