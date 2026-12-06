# Domain module boundaries and responsibilities — Phase 01 result

These are domain ownership boundaries, not empty NestJS module-generation instructions. Each implemented domain should have its own controllers/DTOs, application use cases, domain policy and persistence/integration adapters where justified. Modules own facts/invariants; other modules use application contracts and never mutate their tables directly.

## Bounded contexts

| Module | Owns and responsibilities | Collaborates through contracts with | Explicitly does not own |
|---|---|---|---|
| **Organization & Stores** | Two store identities, address/contact/configuration, store scope context | Inventory, Procurement, Sales/Fulfillment, People, Reporting | Stock balances or order state |
| **Identity & Access** | Individual user accounts, authentication/session, employee binding, configurable roles/permissions/grants and store scope | Every protected use case; People employee identifier | Business workflow rules or frontend-only security |
| **People** | Employee/employment profiles and history, store assignments, attendance, leave, salary/payroll inputs | Identity binding; Finance payroll-posting contract; audit | Login secrets, permission engine, direct journal rows |
| **Catalog** | Product categories, products/images/descriptions/status, variants/options/SKUs | Inventory, Procurement, Sales, Reporting | Stock balances or cost valuation |
| **Customers** | Reusable customer identity/contact/address and privacy-scoped history lookup | Sales order creation | Order fulfillment or settlement |
| **Inventory** | Append-only movements; physical/custody states; reservations; availability projection; transfer; adjustment; return quarantine/inspection/release; shared variant WAC | Catalog and Store identities; commands from Sales/Procurement; read models | Supplier purchase lifecycle, internal order state, courier API truth, journals |
| **Procurement** | Supplier, purchase, purchase lines, partial receipts, receipt/cost source facts and discrepancy lifecycle | Inventory receive/WAC command; Finance posting contract | Direct stock balance changes or a second valuation algorithm |
| **Sales & Fulfillment** | Customer order and line snapshots; one-store allocation; internal order lifecycle/status history; pre-dispatch edits; dispatch intent; employee-confirmed delivery outcome; return/exchange linkage | Inventory reserve/release/dispatch/return contracts; Finance delivery/correction posting; outbound booking port | Inventory ledger writes, provider status truth, direct journals |
| **Courier Integration** | Provider configuration/adapter, booking attempts/parcel ids, tracking snapshots and normalized observation, Payment ID fetch batches/raw snapshots/settlement lines/match exceptions | Outbound booking port; order reference/matching coordinator; Finance reconciliation/posting contract | Internal order status, product-level delivery confirmation, physical stock receipt, duplicate financial posting |
| **Finance & Accounting** | BDT chart, July–June period controls, accrual/double-entry journals, automatic posting, manual journal controls, expenses, subledgers/reconciliation, reports | Posting contracts from Procurement, Sales, Courier settlement, People and Expenses | Source operational record mutation or external provider wire format |
| **Reporting & Dashboard** | Read-only scoped queries, report definitions and projections | Authorized query contracts/read models from domains | Business, stock or accounting writes |
| **Platform** | Audit envelope, system settings, health, notification/outbox and bounded scheduled-task coordination | Cross-cutting injected contracts | Hidden domain ownership or assumed always-on worker |

BRD role examples (Salesperson, Store Manager, Inventory Manager/Staff, Purchase Manager, Courier Operations Staff, Accountant, Business Manager, Administrator) inform permission presets, not immutable roles. Customizable grants and store-level access are confirmed. Manual journals are restricted to authorized Admin/Accountant. Exact permission matrix and dual-control remain open.

## Dependency and orchestration rules
- Base identifiers: Organization/Stores, Catalog, Customers and employee principal IDs. Inventory depends on variant/store identity; Procurement depends on Catalog/Store and invokes Inventory; Sales depends on Customer/Catalog/Store and invokes Inventory; People depends on Store as needed.
- Finance is called through a posting application contract by applicable domain use cases; it does not call back into source domains to mutate source facts.
- Courier adapter stores Order ID as an opaque internal reference. Booking originates from Sales through an outbound port; settlement orchestration uses an order-matching/query contract to reconcile provider lines. Provider code never imports the Sales domain or writes order status.
- To avoid a Sales↔Courier/Finance cycle, define outbound ports at the initiating use-case boundary and inject adapters at the application composition root. A composition-level coordinator can invoke several modules; it owns no domain policy.
- Reporting consumes read-only query contracts/projections; no report code writes ledgers.
- Identity, audit, config and transaction context are cross-cutting infrastructure/application concerns. Keep domain policy independent from Nest/Prisma.

```mermaid
flowchart LR
  Org[Organization / stores]
  Cat[Catalog]
  Cust[Customers]
  People[People]
  IAM[Identity & access]
  Inv[Inventory]
  Proc[Procurement]
  Sales[Sales & fulfillment]
  Courier[Courier integration]
  Fin[Finance & accounting]
  Reports[Reporting]
  Compose[Application composition / coordinators]
  Org --> Inv
  Cat --> Inv
  Org --> Proc
  Cat --> Proc
  Proc --> Inv
  Org --> Sales
  Cat --> Sales
  Cust --> Sales
  Inv --> Sales
  People --> Fin
  Proc --> Fin
  Sales --> Fin
  Courier --> Fin
  Org --> People
  Compose --> Sales
  Compose --> Courier
  Compose --> Fin
  Sales --> Reports
  Inv --> Reports
  Proc --> Reports
  Courier --> Reports
  Fin --> Reports
  IAM -. policy .-> Sales
  IAM -. policy .-> Inv
  IAM -. policy .-> Proc
```

Arrows represent use-case calls/read contracts or posting requests—not table imports. `Compose` resolves cross-module ports and external adapters; no arrows return to source modules. Shared-database transaction coordination may be used in the modular monolith, while code ownership remains modular.

## Transaction/side-effect boundaries
- **Order reserve/edit/cancel:** Sales use case plus Inventory command; all order/line/reservation changes atomic and concurrency-safe.
- **Purchase receive:** Procurement receipt plus Inventory movement/WAC and applicable Finance event coordinated as one local transactional unit where practical.
- **Transfer:** Inventory-owned dispatch and receipt movements; no Finance command.
- **Dispatch/delivery/return:** Sales command coordinates Inventory custody, audit and applicable Finance posting; delivery is based on employee-confirmed line outcome.
- **Courier API:** network calls occur outside DB transactions. Persist attempt/snapshot then apply successful results with idempotent local transactions; bulk success is per order.
- **Settlement:** fetch outside transaction, persist immutable snapshot, then match/update order projection/post via separately retriable idempotent operations. Re-fetch cannot post a duplicate.
- **Notifications/long tasks:** use outbox or DB-backed finite jobs where needed; no required permanent worker. Details proposed in ADR-005.

These boundaries are Phase 01 architecture analysis, not final Prisma table design. No full schema, API or business Nest modules are introduced by this task.
