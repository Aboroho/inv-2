# Domain model and entity relationships (Phase 01 analysis)

**Status:** conceptual domain model, not a Prisma/database schema. It describes ownership, identity and invariants from the preserved BRD plus confirmed decisions. Phase 02 must turn accepted concepts into a schema only after reviewing open questions. The complete source is `docs/business/business-requirements.md`.

## Domain map

```mermaid
flowchart LR
  Org[Organization & Stores] --> Catalog[Product Catalog]
  IAM[Identity, Employees & Access] --> Org
  Catalog --> Inventory[Inventory Ledger & Valuation]
  Org --> Inventory
  Catalog --> Procurement[Procurement & Receiving]
  Procurement --> Inventory
  Customer[Customer] --> Sales[Orders & Fulfillment]
  Catalog --> Sales
  Org --> Sales
  Sales --> Inventory
  Sales --> Courier[Courier Booking, Tracking & Settlement]
  Inventory --> Finance[Accounting & Journals]
  Procurement --> Finance
  Sales --> Finance
  Courier --> Finance
  People[People, Attendance & Payroll] --> Finance
  Sales --> Reporting[Reports / Dashboard]
  Inventory --> Reporting
  Procurement --> Reporting
  Courier --> Reporting
  Finance --> Reporting
  IAM --> Audit[Audit & Activity]
  Org --> Audit
  Catalog --> Audit
  Inventory --> Audit
  Procurement --> Audit
  Sales --> Audit
  Courier --> Audit
  Finance --> Audit
  People --> Audit
```

Arrows denote use-case/data dependencies or source facts read by reporting, not permission to directly mutate another module's tables. The application composition layer coordinates use cases; domain modules expose application contracts. All dependencies must remain acyclic.

## Entity families and relationships

### Organization, identity and access
- **Store**: one of the two physical stores, business identity/contact details and operational location. Store is a dimension of stock, transfer, receipt, order fulfillment, return receipt, employee assignment and scoped reports.
- **Employee**: person/employment record (including former employees so prior actions remain attributable); carries contact/employment/store/position fields from BRD. An employee may be assigned one or both stores depending on approved grant model.
- **UserAccount**: login identity linked to an employee; not the employee record itself. Some employees may not need a login; BRD says each employee who uses system has an individual account.
- **Role / Permission / EmployeeGrant / StoreScope**: configurable role bundles and explicit user/role grants; a user can have multiple responsibilities/scopes. Permissions are backend-enforced. Proposed roles in BRD include Salesperson, Store Manager, Inventory Manager/Staff, Purchase Manager, Courier Operations Staff, Accountant, Business Manager, Administrator. Role names do not automatically imply access; exact action matrix remains an owner-configurable policy.
- **AttendanceRecord / LeaveRecord / PayrollPeriod / PayrollItem / SalaryPayment / Advance / Deduction**: distinct dated people/payroll evidence. Finalized payroll is immutable/corrected explicitly and linked to finance; policies unresolved.

### Catalog and customer
- **ProductCategory** groups catalog items.
- **Product** holds product-level identity, description, images, active state and merchandising attributes.
- **ProductVariant** is independently identifiable inventory/costing unit, with attributes such as size/color as applicable and unique SKU. Variant dimensions are product-specific; a bag need not have a size.
- **Customer** is independent from individual orders and may have reusable contact/address/notes and order/delivery/return history. Store customer details on the order as a historical snapshot where needed; subsequent profile changes must not silently rewrite prior order evidence. Phone-based lookup needs normalization/privacy rules.

### Procurement and stock
- **Supplier** has supplier identity and purchase history.
- **Purchase** belongs to a supplier, records date, destination/receiving store, lines, unit costs, additional costs/notes and lifecycle.
- **PurchaseLine** identifies a product variant, ordered quantity and source purchase price; multiple receipt records can fulfill one line.
- **PurchaseReceipt / ReceiptLine** records physically received quantities, destination, date, responsible employee, cost evidence and discrepancy. Total receipts cannot silently exceed ordered quantity; explicit over/short handling is needed.
- **InventoryMovement** is append-only stock custody/quantity history, keyed to source business event and actor; it records variant, units, source/destination location or custody bucket, event time and carrying-cost context.
- **InventoryBalance** may be a derived/cache read model by variant/store/custody; must reconcile to movement ledger. It is not the sole truth.
- **Reservation** links an order line to variant/store quantity and lifecycle; it is an allocation overlay on owned stock, not a second stock bucket. Reservation must be released/consumed exactly once.
- **StockTransfer / TransferLine** records source/destination, requested/dispatched/received quantities, status, actors, timestamps and discrepancies. It has inventory movements, but no financial transaction.
- **StockAdjustment** records authorized reasoned physical corrections through ledger movements, not direct balance edits.
- **Inspection / ReturnReceiptLine** records physical receipt location, condition (good/damaged/defective/missing/under inspection), inspection decision, employee and quantity; return notification, parcel arrival and sellable release are separate events.
- **VariantValuation** conceptual aggregate stores business-wide quantity/value/weighted average, not per-store average. Exact eligible inventory buckets and cost/rounding rules require Phase 02 owner decisions.

### Sales, delivery and exchange
- **Order** links a customer (or retained customer snapshot), one fulfillment store, date/source/salesperson, shipping/discount/packaging/COD inputs, internal lifecycle and audit history.
- **OrderLine** snapshots chosen variant, description/price/discount/quantity and ordered quantity. Catalog edits later do not rewrite historical line facts.
- **OrderStatusHistory** records state transition, actor/time/reason; provider tracking is not a source of internal order status.
- **Dispatch** links an order to a complete-store fulfillment handover/courier parcel and movement. Partial dispatch is excluded.
- **DeliveryConfirmation / DeliveryLineOutcome** is an employee-confirmed, idempotent record of actual delivered, refused/returned and outstanding quantities, not inferred solely from courier API.
- **ReturnCase / ReturnReceipt / Inspection** links returned product to original line/order and physical receiving store, tracking return custody and inspection; after-delivery customer returns must be distinguishable from non-acceptance at first delivery (open semantics).
- **Exchange** links original order/line and return quantities to replacement product/variant/quantity, source store, return store, responsible employee and additional amount payable/refundable. Replacement dispatch has independent inventory/courier lifecycle.
- **CustomerPaymentAllocation / OrderPaymentFact** may represent order payment facts and multiple settlement/payment allocations; business meaning and detailed relationships require clarification. Do not equate provider batch with an order or customer order creation.

### Courier and settlement
- **CourierProvider** configuration/adapter identity (initial provider Steadfast; secrets are external config).
- **BookingBatch / BookingAttempt / CourierParcel** represents bulk submission and per-order success/failure, provider parcel ID, request correlation, timestamps and retry/idempotency; successful orders remain booked if others fail.
- **TrackingSnapshot** is append-only provider observation plus normalized status mapping/version, fetched time and raw-response reference. It never alone confirms product delivery or physical return.
- **SettlementPayment** represents employee-entered Payment ID and internal review lifecycle; one payment has many provider **SettlementLines**.
- **SettlementSnapshot** preserves every fetched raw response/version/time; **SettlementLine** records external order reference, gross collection, charges/deductions, net payable and provider line identity.
- **SettlementMatch** links line to one internal Order using the verified internal Order ID, or records unmatched/review state; do not silently fuzzy-match. Re-fetch history is retained; latest order payment projection is derived/updated idempotently.
- **PaymentAdjustment** is a separate, reasoned, actor-attributed manual correction linked to order/payment and distinct from original provider data.

### Finance, reporting and audit
- **ChartOfAccount / AccountingPeriod** support BDT, July–June and accrual control.
- **JournalEntry / JournalLine** are the authoritative posted accounting ledger; each entry balances, has a source/event idempotency reference and posting/reversal audit. Posted history is immutable.
- **Expense / ExpenseCategory / ExpenseEvidence** identifies amount/date/store/payment method/employee and whether order-associated versus general; posting is through Finance only.
- **SupplierPayable / CourierReceivable / CashBankMovement** are conceptual balances or subledger facts, not arbitrary mutable totals. Final subledger boundaries depend on approved chart and cash workflow.
- **AuditEvent** records important before/after or immutable references, actor, time, operation and correlation; separate from operational logs.
- **ReportProjection** is derived/read-only and reconciled back to source ledgers/journals.

## Key relationship constraints (candidate DB constraints to validate in Phase 02)
- Every order has exactly one fulfillment store; lines refer to one sellable variant and positive quantity. Orders are multi-line.
- Order reservations are bounded by line quantity and store-specific available stock; active reservation quantities cannot oversell under concurrent requests.
- Purchase receipt lines belong to a purchase line; cumulative receipts are tracked against ordered amount and each receipt identifies destination store and employee.
- Transfer source and destination differ; each dispatched/received unit has one custody transition; received quantity cannot be made available before confirmation; discrepancy remains explicit.
- Stock movement source idempotency prevents duplicate application. Every physical unit is represented in exactly one custody/location bucket; reservations overlay rather than duplicate physical quantity.
- Delivery outcomes cannot exceed ordered quantity across the confirmed lifecycle; precise equation awaits clarification of refusal vs post-delivery return.
- One provider Payment ID may link many settlement lines; a line is matched to an internal order only with source identifier evidence; repeated imports have unique provider/source idempotency identity.
- Journal entry debit total equals credit total; source posting key is unique for event/action; reversal links original without editing it.
- Employee departure/archive never destroys historical actor linkage; audit and stock/finance source records are not cascaded away.

## Decisions intentionally deferred to Phase 02
Primary key representation, money precision/scale, quantity types, exact tables and referential actions, inventory state projection strategy, unique external IDs and indexes are schema decisions. Confirm semantics in `docs/decisions/OPEN-DECISIONS.md` first; no schema is implemented in this phase.
