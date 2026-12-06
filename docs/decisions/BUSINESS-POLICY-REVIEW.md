# Business-policy review before database design

**Status:** Decision brief for owner review; recommendations are not approvals.
**Prepared:** 2026-12-06 UTC
**Scope:** Reviews every item OPEN-001 through OPEN-014 in `OPEN-DECISIONS.md` against the preserved BRD and confirmed decisions. No policy is silently resolved here. No schema, migration, seed data or API was created.

## Decision guardrails

### Confirmed facts — not being reopened
These constraints remain fixed unless the user explicitly changes them: two independent physical stores; one store fulfills an entire order; partial delivery supported and partial dispatch excluded; shared business-wide weighted average cost per variant; transfers change inventory location only and create no financial transaction; full double-entry accounting; BDT base currency; July–June fiscal year; accrual accounting; automatic journal generation for applicable events; manual journals restricted to authorized Admin/Accountant; Steadfast initially with both booking/tracking and Payment ID settlement; Hostinger Business Web Hosting initial target; Next.js/NestJS/Prisma/MySQL; modular monolith and API-first boundary. See `docs/business/business-rules.md`.

### Recommendations are proposals
The recommendations below are intended to help the owner choose. A recommendation does not change `business-rules.md`, an accepted ADR, or the BRD. Record an answer only after user approval. Do not proceed into Phase 02 while the P0 decisions marked “before Phase 02” await owner review/approval.

## Prioritized owner approval list

### Priority 0 — approve before Phase 02 schema design begins
These materially shape entities, relationships, ledger facts, numeric representation, or transaction integrity.

1. **OPEN-001 — Additional purchase cost capitalization and allocation.** Choose which additional expenses become inventory cost and allocation method.
2. **OPEN-002 — WAC eligible custody/value and return valuation.** Confirm which owned states are valued and how returned/damaged units affect the shared average.
3. **OPEN-003 — Order-line delivery/refusal/return quantity semantics.** Define separate outcomes and invariant for ordered, delivered, returned and outstanding quantities.
4. **OPEN-004 — Exchange aggregate and payment boundary.** Approve the high-level relation between an exchange, original order, replacement fulfillment, return and amount adjustment; detailed customer policy can be completed before Phase 08.
5. **OPEN-005 (schema portion) — Decimal precision and rounding.** Confirm storage precision for transaction money and unit WAC; detailed chart/opening balances and period governance can be finalized before Finance posting is implemented.
6. **OPEN-006 — Order economics and event mapping boundary.** Confirm what is stored as line/order amounts and which event amounts are recognized on delivery vs settlement; keep accrual and delivered-only recognition fixed.
7. **OPEN-007 (schema portion) — Payment/order cardinality and settlement corrections.** Confirm whether one order can have multiple Payment IDs/partial allocations and how corrected/removed provider lines are handled. Provider payload facts remain subject to official docs.
8. **OPEN-008 — Supplier receipt/invoice/payable lifecycle.** Choose whether receipt, invoice or both create payable/accounting events, and whether supplier payments are in scope.
9. **OPEN-009 — Inventory adjustment and discrepancy control model.** Confirm negative-stock policy, adjustment authorization/approval and transfer-loss discrepancy outcome sufficiently to model approval/audit records.

### Priority 1 — decide before the corresponding workflow schema/API, can be modeled generically for Phase 02 only with owner-approved boundary
10. **OPEN-010 — Order identifiers and reservation/status policy.** An immutable internal key can be separate from a display Order ID; display format and reservation expiry/status transitions can be deferred to Sales design, but draft-reservation behavior should be decided before order workflow implementation.
11. **OPEN-011 — Employee permission defaults, payroll and salary privacy.** Customizable permissions, individual accounts, store scope and Admin/Accountant manual journals are already confirmed. Only default grants, separation of duties, payroll calculations and sensitive-field access remain open. Payroll details can wait until Phase 12; the permission framework remains generic.
12. **OPEN-012 — Privacy and retention.** General minimization, access restrictions and historical integrity can guide schema now; exact retention/deletion/export periods and legal requirements must be confirmed before production data/retention workflows.

### Priority 2 — defer to implementation/deployment research phase
13. **OPEN-013 — Hostinger account-specific capacities and deployment contract.** Hosting target is confirmed; verify exact Node version, monorepo build/start, resource/DB/cron limits in staging before Phase 17. Not a business schema blocker.
14. **OPEN-014 — Official Steadfast API contract.** Steadfast is confirmed; endpoints, authentication, response fields, stable settlement line IDs and provider behavior must be verified from current official documentation before Phase 09/10. This is a research prerequisite, not a policy choice, and must not be guessed during schema design.

---

## Detailed decision assessments

### OPEN-001 — Additional purchase costs in shared WAC

**Current situation and BRD:** BRD §4 asks for unit purchase prices and “additional purchase expenses”; it also requires purchase-batch cost history for valuation/profit. Confirmed decision fixes business-wide WAC per variant and says purchase receipts update it. The BRD does not define which additional costs are inventory costs or how to allocate shared costs.

**Why it matters:** It changes the receipt's recognized cost, WAC, inventory carrying value, delivered COGS, supplier payable/expense totals and audit explainability. A choice affects receipt-line relationships and whether cost allocations are immutable source records or editable totals.

**Practical alternatives:**

| Option | Advantages | Disadvantages |
|---|---|---|
| A. Exclude all additional expenses from inventory; record them as period/general expenses | Simplest costing; avoids arbitrary allocations | May understate inventory/COGS relationship; cannot attribute freight/landed cost to products; may not satisfy “actual purchase cost” intent |
| B. Allocate every additional cost by received unit quantity | Simple and explainable for similar items | Misallocates mixed-value products; assumes same cost per unit regardless of purchase value/weight |
| C. Directly assign traceable costs to a line; allocate shared costs using an approved basis (e.g., line extended purchase value) | Best traceability; direct costs remain accurate; common mixed purchase cost can be allocated consistently | Requires explicit allocation basis and adjustment handling; different basis (weight/volume/quantity) may be more appropriate for some expense types |

**Recommendation (not a decision):** Capture each expense separately with type and receipt/purchase reference. Assign directly attributable charges to the affected line; allocate genuinely shared landed costs by an owner-approved basis, with extended purchase value as a practical default candidate. Preserve original and allocated amounts. Do not automatically capitalize costs that the owner classifies as period expense.

**Illustrative example:** A receipt contains 20 pairs at BDT 700 and 30 pairs at BDT 800, plus a hypothetical shared BDT 500 freight cost. Allocation by extended purchase value assigns BDT 184.21 to the first line and BDT 315.79 to the second (about BDT 9.21 and BDT 10.53 per pair respectively). These are example numbers only, not a chosen accounting treatment.

**Effects:**
- **Inventory:** Defines what enters shared WAC at receiving and how source-cost evidence is stored.
- **Orders:** Changes cost basis used for delivered line COGS, not the confirmed order fulfillment rules.
- **Accounting:** Determines inventory asset versus expense and payable allocation.
- **Reporting:** Changes inventory valuation, gross/order profit and landed-cost reports.
- **Database:** Likely needs separately recorded purchase expenses, direct/shared allocation records, allocation basis/version, and immutable receipt costs rather than one overwritten unit cost.

**Timing:** **P0; owner approval required before Phase 02 final receipt/cost schema.**

**Owner response:** Pending.

### OPEN-002 — Valuation scope across custody states and returned goods

**Current situation and BRD:** BRD §§2–3 lists store stock, reserved, courier stock, transfer transit, returns awaiting inspection, damaged/unsellable. Confirmed WAC is business-wide per variant; transfer cannot change total quantity or WAC. Delivered units leave inventory/trigger COGS; returned units are sellable only after physical receipt and inspection. The rules do not explicitly state whether goods in courier/transfer/quarantine are included in the WAC denominator/value, nor how returned goods re-enter value.

**Why it matters:** If stock in transit is excluded from owned value, the same units can disappear from aggregate valuation and later distort WAC on receipt. Return valuation can cause the value of the same product to be restored at historical cost or revalued at current average, changing COGS and profit. Reservation must not double-count physical units.

**Practical alternatives:**

| Option | Advantages | Disadvantages |
|---|---|---|
| A. Include all business-owned units in transit/courier/quarantine in the business-wide inventory pool; treat reservation as an overlay; write down damaged/missing stock through an explicit event | Maintains ownership/carrying value through custody changes; transfers are naturally value-neutral; reservation does not alter valuation | Requires reliable custody reconciliation; damaged goods need impairment/write-off policy; quarantined items are not available even though valued |
| B. Count only sellable store-floor stock in WAC; exclude transit/courier/quarantine | Simpler physical count for sale-ready stock | Average can shift just because a parcel/transfer changed location; can lose carrying value during custody and distort later receipts/returns |
| C. Keep separate valuation pools per custody state and consolidate for reporting | Explicit state-specific value and impairment | More complex; risks contradicting simple business-wide WAC if pools calculate different averages |

For returns, options are: (1) restore at original dispatched carrying cost with linked reversal evidence; (2) re-enter at current business-wide average; (3) defer valuation/write off until approved inspection. Option 1 most directly preserves cost/reversal traceability; it must be tested for consistency with the shared-WAC pool and is not confirmed.

**Recommendation (not a decision):** Use one business-wide per-variant valuation pool over all units still owned by the business, regardless of store, transfer, courier or return-quarantine custody; reservation is only a commitment overlay. A transfer changes custody, never valuation. Keep damaged/defective/missing stock separately unavailable and post any impairment/disposal explicitly. For a valid sellable return, retain original dispatch carrying cost and return it with a linked cost reversal rather than silently substituting a new purchase cost; owner/accountant must approve how that event affects the current shared average.

**Illustrative example:** A variant has 10 pairs in Store A, 5 in Store B, 4 with courier and 1 physically returned but awaiting inspection. If all remain business-owned, aggregate owned quantity is 20; a reservation of 3 from Store A does not make that 23. Transfer of 2 from A into transfer transit preserves total 20 and value. After delivery confirmation for 2 pairs, owned quantity reduces by 2 and delivered COGS uses the confirmed WAC. This example assumes custody states remain owned until delivery/loss disposition and needs owner approval.

**Effects:**
- **Inventory:** Sets the valuation pool and prevents custody-based quantity/value loss or reservation double count.
- **Orders:** Defines whether dispatched/undelivered goods stay in stock valuation and cost basis for delivered lines.
- **Accounting:** Determines inventory assets, COGS timing, return reversals and damage write-offs.
- **Reporting:** Affects stock value by state, consolidated inventory, gross profit and return/damage reports.
- **Database:** Needs custody movement, value snapshots, return link/cost basis, and a per-variant business-wide valuation projection; no store-specific average.

**Timing:** **P0; approve before valuation, return and movement schema.**

**Owner response:** Pending.

### OPEN-003 — Returned, refused, outstanding and returned-to-sender quantities

**Current situation and BRD:** BRD §§7 and 9 require ordered, delivered, returned, outstanding and outcome per item. Its examples include 1 ordered/0 delivered/1 “returned” and 2 ordered/1 delivered/1 “returned.” It also separates courier return status, physical receipt and inspection. Those fields do not distinguish initial refusal from a customer return after delivery or a parcel still travelling back.

**Why it matters:** A refused unit was never delivered, while an after-delivery return follows a recognized sale. Their inventory custody, revenue, COGS, refund and return-rate consequences differ. A single `returnedQuantity` can make totals double-count or produce invalid checks.

**Practical alternatives:**

| Option | Advantages | Disadvantages |
|---|---|---|
| A. One “returned” quantity includes refused and later customer-returned units | Matches existing BRD examples/UI wording; simple summary | Cannot identify whether a sale happened; unsafe for accounting and inventory; ambiguous quantity equation |
| B. Define “returned” only as post-delivery customer return; track refusal/non-acceptance separately | Accounting and customer-return history are clearer | BRD example with 0 delivered/1 returned needs a separate display mapping; users may expect courier return in same column |
| C. Store immutable outcome events: delivered/accepted, refused/not accepted, later customer return, courier return signal, physical receipt and inspection; derive display totals | Preserves all facts and allows multiple timelines; aligns with confirmed custody separation | More complex UI and reporting; owner must define summarized “returned” and outstanding formula |

**Recommendation (not a decision):** Option C. Keep separate canonical event quantities and statuses. Define display values as projections only. A line-level arithmetic rule should be approved for initial dispatch outcomes, while later customer-return quantities should refer to previously delivered quantity and never erase that delivery. Courier-return signal and physical receipt remain separate.

**Illustrative example:** Order line quantity 2: customer accepts 1 and refuses 1. Record delivered=1, refused=1, later-return=0, courier-return-expected=1, physically-received=0, inspected=0. Once the refused pair reaches Store B and passes inspection, physical receipt and sellable quantity become 1 at Store B. If the accepted pair is returned a week later, that is a separate later-return event against the previously delivered unit.

**Effects:**
- **Inventory:** Keeps courier custody separate from inspected return inventory and avoids duplicate stock restoration.
- **Orders:** Determines line equations, final order status and post-dispatch correction behavior.
- **Accounting:** Separates no-sale/refusal from revenue reversal/refund after a delivered sale.
- **Reporting:** Distinguishes delivery success, refusal, later return, return-to-sender and unreceived returns.
- **Database:** Strongly affects delivery/return event entities, quantity checks, idempotency and status constraints; one mutable quantity is insufficient.

**Timing:** **P0; owner approval before order/delivery/return schema.**

**Owner response:** Pending.

### OPEN-004 — Exchange relationship, replacement fulfillment and payment difference

**Current situation and BRD:** BRD §10 requires original order/product/variant/returned qty, replacement variant/qty, source and return stores, status, amount payable/refundable, employee; replacement may be dispatched separately and movements are independent. Confirmed rules require one store per complete order and no partial dispatch. Timing of exchange vs inspection and financial treatment are unspecified.

**Why it matters:** Modeling an exchange as editing an old order line would erase delivered/sold history. A replacement can have a different store, SKU, price and courier trip. Schema must decide whether it is a child fulfillment order or an event attached to the original order, and how additional collection/refund relates to payment allocations.

**Practical alternatives:**

| Option | Advantages | Disadvantages |
|---|---|---|
| A. Replace the original order line in place | Minimal workflow | Destroys historical truth; cannot reconcile original delivery/COGS/courier settlement; rejected by audit/history rules |
| B. Exchange case with linked return and a distinct replacement fulfillment/order (one source store) | Preserves original sale; independent stock and courier movements; supports separate parcel and store | More linked records and explicit amount reconciliation; owner must define when replacement is reserved |
| C. Record only an adjustment note and manually create unrelated replacement order | Easy to implement first | Weak traceability; no reliable original-to-replacement reporting or net exchange amount |

**Recommendation (not a decision):** Option B. Treat replacement as a new child fulfillment record linked to the exchange and original order; it has exactly one source store, its own reservation/dispatch/delivery, and cannot split. Keep original order line and delivery facts immutable. Record payable/refundable amount as an explicit adjustment/payment allocation, not a rewrite of the original order price.

**Illustrative example:** A customer receives a size-38 shoe and requests size 39. The original delivered line remains recorded; a linked return case tracks physical receipt/inspection of size 38. The replacement size 39 is reserved at Store B and sent as a separate complete parcel. Any price difference is recorded against the exchange, but the amount, collection/refund route and whether replacement may ship before return receipt require owner choice.

**Effects:**
- **Inventory:** Separate movement out/in, store scope, reservation, quarantine and carrying value.
- **Orders:** Keeps original complete order and replacement one-store fulfillment independently traceable.
- **Accounting:** Requires approved revenue/COGS reversal, replacement sale, receivable/refund and price-difference mapping.
- **Reporting:** Supports exchange rate, original/replacement product performance, store and financial differences.
- **Database:** Needs exchange aggregate and links to original line, return and replacement fulfillment, plus adjustment/settlement references. In-place line mutation is not acceptable.

**Timing:** **P0 for relation/aggregate decision before Phase 02; detailed eligibility, exchange window and price/refund policy can be completed before Phase 08.**

**Owner response:** Pending.

### OPEN-005 — Monetary precision, rounding, Chart of Accounts and journal controls

**Current situation and BRD:** Full double-entry, BDT, July–June, accrual, automatic applicable journal entries and Admin/Accountant-only manual journals are confirmed. BRD §§12, 14 and 15 requires P&L, balance sheet, expenses, cash/bank, receivables/payables and order-level profit, but does not define Chart of Accounts, opening balances, precision, rounding, close controls or account mappings.

**Why it matters:** Decimal precision affects every monetary field and WAC. Account hierarchy and posting controls affect journals and reporting. Reopening confirmed fiscal year/manual-journal constraints would be incorrect; only details are open.

**Practical alternatives:**

| Choice | Advantages | Disadvantages |
|---|---|---|
| Two decimal places for all monetary/unit-cost values | Familiar BDT presentation and compact values | Repeated allocation/WAC rounding can accumulate; unit average may need more precision than a posted amount |
| Store transaction amounts at approved currency precision; retain higher Decimal precision for unit cost/average/allocation; round at defined posting/document boundaries | Preserves calculation accuracy and clear posted totals | Requires owner-approved scale and rounding mode; reports must distinguish stored unit precision from payable amount |
| Use binary floats/round opportunistically | Simple code superficially | Prohibited: unreliable arithmetic, journal imbalance and inconsistent WAC |

For chart/control: (A) define all account codes/mappings before any schema; (B) use a generic account/journal model now and approve chart/opening balances before actual postings; (C) hardcode a tutorial chart. C is not acceptable; A delays schema unnecessarily; B preserves full double-entry capability while avoiding invented accounts.

**Recommendation (not a decision):** Approve a Decimal policy before Phase 02: transaction/accounting amounts use BDT decimal at the approved currency scale; unit WAC and allocations retain additional internal Decimal precision; round only at documented transaction/posting boundaries using an explicitly chosen rounding mode; recheck debit=credit after rounding. Generic Chart of Accounts and journal tables can be designed in Phase 02, while exact account codes/opening balances/posting mappings are approved before Finance posting. Fiscal year and Admin/Accountant manual-journal restriction remain fixed.

**Illustrative example:** A BDT 500 shared freight charge allocated across two variant lines can create sub-taka-per-unit values. If each per-unit amount is rounded immediately to whole Taka, summed inventory value may not equal the source expense. Retaining higher Decimal calculation precision and rounding the final approved journal allocation avoids silent imbalance; actual scale/rounding is for owner approval.

**Effects:**
- **Inventory:** Precision determines WAC and carrying-value reconciliation.
- **Orders:** Line discounts, shipping, packaging, COD, COGS and exchange differences rely on consistent rounding.
- **Accounting:** Needed for balanced journals, account periods, posting idempotency and approved manual-journal role check.
- **Reporting:** Determines reconciliation of subledgers, balance sheet and order profit.
- **Database:** Determines `DECIMAL(p,s)` scales, journal line amounts, unit-cost fields, rounding evidence and chart/period structures.

**Timing:** **P0 for precision/rounding and generic journal structure; detailed chart/opening balance and close/reopen workflow can be approved before Finance implementation.**

**Owner response:** Pending.

### OPEN-006 — Order economics and accrual posting events

**Current situation and BRD:** BRD §§6 and 12 records line price/discount, order discount, shipping charge, packaging charge, final amount and COD. It gives an order profit formula: “Amount Received from Courier - Delivered Product Cost - Packaging Charge.” Confirmed policy requires accrual accounting and only confirmed delivered quantities recognize completed sales/COGS. It does not define treatment/allocation of discount, shipping, COD, packaging, taxes/VAT, courier charges or deposits.

**Why it matters:** “Amount received from courier” is a cash settlement event, not necessarily the delivery-date revenue event under accrual. Partial delivery of a multi-line order requires allocating discounts/charges to delivered vs outstanding lines. The source formula and accrual basis must be reconciled without changing either confirmed constraint.

**Practical alternatives:**

| Option | Advantages | Disadvantages |
|---|---|---|
| A. Recognize all order total only when courier remits cash | Simple to compare to bank receipts | Conflicts with accrual event separation and delivered-only recognition; settlement timing changes sales period |
| B. Recognize delivered product consideration (after approved line discounts) at delivery; record shipping/packaging/tax/receivable components with explicit, separately approved rules; settle receivable when provider remits | Aligns delivered-only/accrual facts, supports partial deliveries and reconciliation | Requires allocation rules and clear order-level vs line-level amounts; needs accountant approval |
| C. Recognize full order total at dispatch or booking | Easier to post once | Conflicts with confirmed delivered-only sales/COGS and can recognize undelivered goods |

A and C must not be adopted if they contradict confirmed accrual/delivered-only constraints.

**Recommendation (not a decision):** Use B as architecture direction. Preserve original price, discounts and charges separately at order/line level. Recognize only delivered line consideration under accrual; track courier receivable/settlement separately. Owner/accountant must approve allocation of order-level discounts and shipping/packaging across partial deliveries, tax treatment, COD/deposit, and the exact definition of the management “order profit” report. Do not treat BRD example as a complete journal map.

**Illustrative example:** Order: shoe BDT 1,500 and bag BDT 1,200; order discount BDT 100; shipping BDT 80; packaging BDT 50. If only the shoe is confirmed delivered, the system knows the BDT 1,500 line and its discount only if discount allocation has a rule. It must not recognize the bag sale/COGS or wait to pretend courier cash receipt was the original delivery event. Whether shipping/packaging is revenue, cost, pass-through, or allocated is an owner decision.

**Effects:**
- **Inventory:** Delivered line quantities consume shared WAC; nondelivered units remain courier-held until return.
- **Orders:** Defines stored line/order totals, partial-delivery allocation, COD and price snapshot semantics.
- **Accounting:** Core revenue/COGS/receivable/expense posting event; tax and charge accounts require approval.
- **Reporting:** Drives sales, gross profit, order profit and period/date/store attribution.
- **Database:** Requires explicit components and delivery-linked allocation/posting references; avoid storing only one final total.

**Timing:** **P0 before Order/Finance schema and any automatic revenue/COGS postings.**

**Owner response:** Pending.

### OPEN-007 — Courier settlement cardinality, re-fetch changes and reconciliation

**Current situation and BRD:** BRD §11 says staff enters one Payment ID, API returns multiple orders with collection, charges, deductions and net payable, matches by internal Order ID, shows unmatched, allows refetch, preserves history, allows reasoned manual adjustment and avoids duplicate processing. BRD §16 says an order may have multiple payment allocations. Confirmed integration is Steadfast Payment ID settlement; exact API contract is not yet verified.

**Why it matters:** One payment-to-many orders is confirmed; many payments/partial settlements per order and provider correction semantics determine link cardinality, immutable snapshot design, reconciliation status and duplicate posting prevention.

**Practical alternatives:**

| Option | Advantages | Disadvantages |
|---|---|---|
| A. One Payment ID per order / overwrite current settlement values | Simple tables | Contradicts one payment containing many orders; loses multiple allocations/refetch history; risks duplicate postings |
| B. Payment batch → immutable fetch snapshots → settlement lines → explicit order allocations/match states; many batches/lines may link to an order under approved policy | Supports BRD, snapshots, unmatched lines and re-fetch diffs; auditable and idempotent | Requires stable provider line identity or carefully governed fallback; more reconciliation workflow |
| C. Store only raw JSON and calculate matches at report time | Flexible against API changes | Weak constraints, poor review/update state, difficult to prevent duplicates and report line-level status |

**Recommendation (not a decision):** B. Preserve raw and normalized immutable snapshots; each payment has many lines; each line exact-matches using internal Order ID evidence; unmatched/ambiguous stays separate. Support one order receiving multiple settlement allocations, subject to owner-approved semantics. Refetch creates a new snapshot and diff; only genuinely new/corrected economic events invoke Finance with unique source identity. Keep manual adjustment distinct from provider facts.

**Illustrative example:** Payment ID `PAY-example` returns three order records: two match internal orders and one unknown Order ID. Persist all three; match/update two, show the third unmatched. A later fetch changes a charge on one matched record: preserve the old snapshot and record a correction/reconciliation state; do not create a second receipt/revenue journal for the same settlement line. `PAY-example` is illustrative, not a real provider identifier.

**Effects:**
- **Inventory:** Settlement itself does not restore stock; return status remains separate from physical receipt.
- **Orders:** Updates payment-related projection and supports multiple Payment IDs/allocations without duplicating orders.
- **Accounting:** Reconciles receivable, charges/deductions and cash/bank; idempotent source key is critical.
- **Reporting:** Payment totals, matched/unmatched, changed lines, unsettled balances and discrepancy queues.
- **Database:** Requires payment batch, fetch attempt/snapshot, line identity, order match/allocation, manual adjustment and posting source key/history.

**Timing:** **P0 for cardinality, snapshot immutability and idempotency before Phase 02 settlement/accounting models.** Official provider field/line identity details are deferred to Phase 09/10 research.

**Owner response:** Pending.

### OPEN-008 — Supplier payable and payment lifecycle

**Current situation and BRD:** BRD §4 supports purchase creation, partial physical receipts, purchase prices and additional expenses. BRD §12.1 requires supplier payables and §14 financial expenses, but does not specify supplier invoices, credit terms, deposits, invoice matching or payment workflow. Confirmed accounting is accrual.

**Why it matters:** Purchase order, physical receipt, supplier invoice and cash payment are different events. Choosing one event as the payable trigger changes inventory asset/GRNI/AP balances and reconciliation. It affects whether purchase records and receipts have one-to-many invoices/payments.

**Practical alternatives:**

| Option | Advantages | Disadvantages |
|---|---|---|
| A. Payable at purchase-order confirmation | Simple expected liability | Order may be cancelled/partially received; may recognize a liability before goods/invoice obligation is established |
| B. Inventory/receipt accrual at physical receiving to goods-received-not-invoiced, invoice later matches/clears to AP, payment clears AP | Accrual and partial receipts reconcile; preserves distinction among ordered/received/invoiced/paid | Adds GRNI and invoice-matching workflow; must confirm operational invoice evidence exists |
| C. AP only when supplier invoice is entered; receipt remains inventory with accrued offset only if approved | Matches invoice-led operations and avoids assumed vendor terms | If no invoice capture exists, inventory receipt/accounting timing can be incomplete; matching receipts requires process |

**Recommendation (not a decision):** Ask whether supplier invoices and payments will be entered in this system. If yes, B is the most complete accrual workflow: no payable just for a purchase order; record receipt quantity/cost and an approved receipt-accrual, match invoice, then record payments. If invoices are out of scope, choose C with an explicitly approved accrual source and reconciliation process. Do not create AP at order confirmation by default.

**Illustrative example:** Purchase 100 pairs; 60 arrive first, 40 later. A supplier invoice may cover all 100 or only 60. The purchase, each receipt, invoice and payment must remain linkable; supplier liability should not assume the remaining 40 have arrived merely because the purchase was placed.

**Effects:**
- **Inventory:** Physical receipts still alone add on-hand and update WAC.
- **Orders:** No direct order effect; affects product cost/availability and supplier-linked operations.
- **Accounting:** Defines inventory/GRNI/AP/payment postings and liability timing.
- **Reporting:** Outstanding received-not-invoiced, supplier payable aging, purchase commitments and cash reports.
- **Database:** Could require supplier invoice, invoice lines, receipt-match allocations, payable ledger, payment allocation, partial receipt balance and reversals.

**Timing:** **P0 before Procurement/Finance schema; detailed vendor terms can follow only if fields remain supported.**

**Owner response:** Pending.

### OPEN-009 — Stock adjustments, negative stock and approval controls

**Current situation and BRD:** BRD §§2, 3, 13 and 16 require damaged/unsellable stock, stock adjustments, transfer discrepancies, responsible employee and audit. Inventory staff may perform authorized adjustments; store managers approve assigned activities. Exact role/threshold/segregation rules are not stated. Confirmed permissions are customizable and store-scoped.

**Why it matters:** Physical count corrections, losses and damage change quantity/value outside purchase, sale or transfer. Direct balance edits undermine the ledger and accounting; missing approval fields cannot be added safely after the fact. Negative availability under concurrency can oversell.

**Practical alternatives:**

| Option | Advantages | Disadvantages |
|---|---|---|
| A. Any inventory user can post an adjustment immediately | Fast operations | Weak fraud/error control, no separation of duties, hard to explain financial value changes |
| B. Every adjustment requires a separate manager approval | Strong control and audit | Slower even for small count corrections; operational bottleneck |
| C. Permission-gated adjustment with reason/category and audit for all; independent approval above configurable quantity/value/risk threshold, no self-approval | Balances operations and control; threshold can vary by category/store | Requires owner-set thresholds and permission matrix; approval state and ledger posting must be modeled |

**Recommendation (not a decision):** C; prevent negative available stock and never write a mutable balance directly. Require a reason and responsible employee for every correction. Separate proposer and approver for high-risk adjustments, damaged/write-off and transfer discrepancy; threshold and approver role are owner choices. A correction posts a movement and, where applicable, Finance posting/reversal.

**Illustrative example:** Store A counts 9 black size-37 pairs while ledger shows 10. Employee creates a count variance of -1 with count note; it is not silently overwritten. If above the owner’s approval threshold, manager approves before a movement/write-off posts; the transfer record remains unchanged.

**Effects:**
- **Inventory:** Defines adjustment types, negative-stock guard, reservation conflict handling and discrepancy-to-writeoff transition.
- **Orders:** Prevents hidden stock correction from invalidating active reservations; oversell/fulfillment behavior.
- **Accounting:** Sets when damaged/lost stock triggers write-off and who can authorize it.
- **Reporting:** Adjustment reason, count variance, shrinkage and approval-aging reports.
- **Database:** Requires immutable adjustment request/approval history, reason, quantity/value, actors, state, store, idempotency, and generated movement/posting references.

**Timing:** **P0 before Inventory schema; exact numeric thresholds may be configurable values approved before adjustment API implementation.**

**Owner response:** Pending.

### OPEN-010 — Order identifiers, status transitions and reservation timing

**Current situation and BRD:** BRD §§6–7 requires searchable Order ID, customer phone, filters, listed statuses, editable pre-dispatch and controlled post-dispatch changes. Courier settlement matches internal Order ID. Reservation is confirmed at order creation by the project decisions; exact draft/hold/expiry policy is not settled. One complete order uses one store.

**Why it matters:** Courier integration needs a stable internal reference. Reservations require lifecycle and expiry/release records. Whether draft saves hold stock affects concurrent allocation and abandoned orders. Status is not the stock ledger.

**Practical alternatives:**

| Choice | Advantages | Disadvantages |
|---|---|---|
| Internal DB ID equals human-readable sequential Order ID | Simple joins/display | Guessable, sequence gaps/concurrency concerns, changing format may affect external references |
| Immutable opaque internal key plus separate unique display Order ID | Stable relations/provider matching while allowing human format changes | Two identifiers must be indexed and clearly distinguished |
| Reserve only after order is confirmed; draft does not reserve | Avoids stock held by incomplete drafts | Salesperson may lose stock before saving; UI must handle conflict |
| Reserve on draft save with configured expiry | Protects sales draft and aligns order creation reservation | Expiry/release jobs and abandoned draft policy required |

**Recommendation (not a decision):** Use a stable internal primary key distinct from a unique user-visible Order ID; send the verified internal/display reference to courier only after provider contract confirms matching semantics. Resolve `draft` vs `confirmed` reservation behavior, expiry and release timing with owner. Preserve BRD status names/configurability, but derive operational inventory/delivery facts separately.

**Illustrative example:** Two salespeople simultaneously create an order for the final black size-37 pair. The inventory transaction permits only one active reservation. A second attempt gets a stock conflict; it cannot change store or reserve only some lines. A stable order key remains unchanged if the display reference format later changes.

**Effects:**
- **Inventory:** Reservation activation/expiry and release need deterministic stock movement/commitment behavior.
- **Orders:** Stable reference, source channel duplicate detection, state transitions and editable fields.
- **Accounting:** Order/hold alone does not recognize completed delivery revenue/COGS; deposits need separate rule.
- **Reporting:** Status history, abandoned holds, order-ID search and aging.
- **Database:** Internal key plus display reference; status history; reservation lifecycle/expiry; idempotency/channel reference where available.

**Timing:** **P1.** A generic internal key and status history are safe design principles; owner should approve human ID and reservation lifecycle before final Order/reservation schema and certainly before Sales APIs.

**Owner response:** Pending.

### OPEN-011 — Payroll, employee privacy and default grants

**Current situation and BRD:** BRD §13 calls for employee profiles, individual accounts, role responsibilities, assigned stores, cross-store staff, activity history, attendance, leave, late attendance, salary, salary payments, advances, deductions and outstanding salary. Confirmed: customizable permissions, individual accounts, store-based access and manual-journal Admin/Accountant restriction. Exact payroll/legal and per-field access rules are not specified.

**Why it matters:** Salary/emergency-contact data are sensitive. Attendance/payroll rules affect tables, audit and journal sources; default roles determine security exposure. Overly broad permissions or premature payroll calculation create privacy and legal risk.

**Practical alternatives:**

| Option | Advantages | Disadvantages |
|---|---|---|
| A. Store all employee and payroll fields in one broadly accessible profile | Easy UI/query | Exposes salary/PII to staff who only need names and operational assignment |
| B. Separate employee identity/employment, login, attendance and restricted payroll records; permission-check sensitive fields and audit access | Least privilege and clear lifecycle; payroll can be added later | Requires explicit API/query field filtering and role policy |
| C. Defer all employee data | Avoids immediate PII | Cannot attribute business actions correctly or meet individual account/store controls |

**Recommendation (not a decision):** B. Build a minimal employee identity/actor and employment/store relationship before operational features; keep authentication account separate; keep salary, emergency contact, payroll and attendance records permission-restricted. Use customizable action grants and store scopes, not hard-coded role power. Do not implement payroll calculations until owner confirms local policy and qualified legal/accounting requirements.

**Illustrative example:** A sales employee at Store A needs a customer order and their activity history but does not need to view another employee’s salary, emergency contact, or Store B inventory. An Accountant needs payroll/accounting access under a specific grant; Admin/Accountant manual-journal authority remains confirmed.

**Effects:**
- **Inventory:** Store employee assignments affect inventory read/write/transfer rights.
- **Orders:** Salesperson identity and store scope appear on orders/delivery/returns.
- **Accounting:** Payroll source events and salary privacy; manual journal permission remains confirmed and unchanged.
- **Reporting:** Employee activity and payroll reports require distinct access scopes.
- **Database:** Employee/User separation, store grants, role/permission links, sensitive payroll records, actor references and audit access metadata.

**Timing:** Default grant matrix and sensitive-field access should be approved before production auth/employee APIs; payroll rules can safely wait until Phase 12. A generic RBAC/scope schema is not blocked by salary formulas.

**Owner response:** Pending.

### OPEN-012 — Privacy, retention, deletion and audit retention

**Current situation and BRD:** BRD §§5, 13 and 16 holds customer address/phone/notes, employee contact/emergency/salary details and requires historical order, inventory, financial and employee activity records. No retention periods, export, deletion or privacy policy is specified. Historical transactions must remain traceable.

**Why it matters:** Retention affects archival/deletion design, snapshots and audit storage. Irreversible cascading deletes can break financial/inventory provenance; indefinite retention of unnecessary PII creates exposure.

**Practical alternatives:**

| Option | Advantages | Disadvantages |
|---|---|---|
| A. Retain all PII indefinitely | Simplest history/search | Excess collection/retention risk and no deletion/export process |
| B. Delete customer/employee records and cascaded dependents on request | Minimizes retained records quickly | Violates required historical transaction attribution and can corrupt audit/finance |
| C. Preserve business record integrity; archive/deactivate; minimize or redact personal fields under an approved retention/legal schedule with controlled export | Balances history and privacy | Requires data classification, retention owner and redaction semantics |

**Recommendation (not a decision):** C. In initial schema, avoid destructive cascade for referenced actors/business records, separate sensitive profile fields where practical, restrict and log access, and design archive/deactivation. Owner must set retention periods, permitted redaction, export/erasure handling, backups and audit retention before launch.

**Illustrative example:** A former employee’s account is disabled, but transfer approvals and journals still show that employee as actor. A customer requests profile removal; historical order and settlement facts cannot disappear, but directly identifying contact details may be restricted/redacted under the approved policy.

**Effects:**
- **Inventory:** Stock events preserve actor/store attribution; historical evidence remains available to authorized roles.
- **Orders:** Customer snapshots preserve transaction context while controlling old contact data.
- **Accounting:** Audit and posted journals must not cascade away; retention/legal hold affects records.
- **Reporting:** Historical reports remain stable while redacted PII is no longer exposed.
- **Database:** Archive flags, restrictive referential actions, data classification, retention metadata and possible redaction strategy.

**Timing:** General integrity/access principles apply now; exact retention/deletion schedule can defer to before production data. Do not perform destructive data design.

**Owner response:** Pending.

### OPEN-013 — Hostinger account-specific capability verification

**Current situation:** Hostinger Business Web Hosting is the confirmed initial target, and the compatibility report documents shared hosting constraints. Exact account Node versions, deployment build/start settings, CPU/RAM/process quotas, DB connection ceilings, environment availability and cron quota require account/staging verification.

**Why it matters:** It affects deploy/run configuration, finite job cadence and capacity, but not core business entities if the system remains portable.

**Alternatives:** (A) assume report-level general support is exact for this account (fast but risky); (B) run staging verification and load/cron/DB smoke tests before deployment (recommended, evidence-based); (C) move to a VPS now (greater control but unnecessary unless tested limitations block requirements).

**Recommendation:** B. Retain Hostinger as confirmed target; verify actual dashboard capabilities before Phase 17, and migrate-compatible to VPS/managed services if real limits fail. Do not add Redis, Docker or always-on worker as a guessed workaround.

**Illustrative example:** A nightly settlement sync may be a bounded database-backed cron task, but the exact job duration, allowed schedule, runtime and DB connections must be tested on the business account.

**Effects:** Inventory/order/accounting/reporting remain portable; DB schema should not encode provider limitations. Deployment settings, job leases/attempts and observability are the main technical impact.

**Timing:** **P2; defer to Phase 17.**

**Owner response:** Verification pending.

### OPEN-014 — Official Steadfast API contract (external verification, not owner policy)

**Current situation:** Steadfast is the confirmed initial provider; booking/tracking and Payment ID settlement are confirmed required integrations. Official endpoint/auth/request/response/status/limits/settlement line identity have not been verified in this task.

**Why it matters:** Wrong endpoint or assumed fields can lose orders or misallocate real money. Provider identifiers and stable line identities affect deduplication and adapter storage, but generic provider-neutral snapshots/matches can be modeled without inventing wire details.

**Alternatives:** (A) infer from third-party tutorials or old snippets (unacceptable); (B) use current official docs and validate exact contract in sandbox/test mode; (C) if official docs are incomplete, ask provider and keep affected operation blocked rather than fabricate behavior.

**Recommendation:** B, with C as fallback. Research official documentation before Phase 09/10; record URL/date/version and contract tests. Do not call real provider until credentials and safe test conditions are approved.

**Illustrative example:** A Payment ID might return multiple settlement records, but the code must learn the actual response and stable record identifier from official docs; it must not assume a guessed path or property name.

**Effects:** Provider booking/tracking may inform order display, but only staff confirmation controls delivery/stock; payment records need raw snapshots and idempotency; finance uses verified amounts; reconciliation reports unmatched records. Database should be provider-neutral and retain opaque raw snapshots/normalized versions, not hard-coded speculative API fields.

**Timing:** **P2 for Phase 02 generic schema; mandatory external verification before Phase 09/10 adapter/API implementation.**

**Owner response:** Official contract research pending.

---

## Decisions safely deferred
- Exact user-facing Order ID format and generated sequence can wait until Sales API/UI; use a separate stable internal key in design and keep any display reference unique.
- Detailed default role grants and employee role presets can wait for Authentication/Employee phases; already-confirmed individual accounts, custom permissions, store scope and Admin/Accountant manual-journal restriction remain fixed.
- Attendance, late/leave, salary cycles, advances, statutory deductions and payroll approval can wait for Phase 12; avoid computing amounts or exposing salary before policy approval.
- Exact privacy retention durations, deletion/export workflows and production backup retention can wait until before launch; use least privilege and preserve referenced audit/financial history now.
- Exact Hostinger runtime/process/CPU/memory/MySQL/cron account values can wait for staging and Phase 17.
- Steadfast wire contract can wait for Phase 09/10; do not create or test fabricated API behavior.
- Detailed Chart of Accounts, opening balances and account-by-account DR/CR mappings can be approved before Finance posting; generic double-entry structure, Decimal representation, BDT/fiscal/accrual settings and posting idempotency are already fixed.

## Owner response checklist
Please answer/approve the P0 recommendations or provide alternatives before the next agent starts Phase 02. A short response can cite IDs (OPEN-001–OPEN-009) and select/modify an option. “Approve recommendation” should be treated as approval only for the specific recommendation in that ID, not for deferred policy details. Until then, Phase 02 remains blocked. Preserve any answer with date and source in `business-rules.md`, update the decision register, and create an ADR if it changes architecture.
