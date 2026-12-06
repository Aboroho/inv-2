# Accounting event and posting architecture

**Status:** Domain design recommendation based on BRD §12/14/15/17 and confirmed user decisions. It is not an approved Chart of Accounts or complete journal mapping. No accounting schema/API has been implemented.

## Confirmed configuration and controls
- Full double-entry accounting; BDT base currency; fiscal year July through June; accrual basis.
- Applicable business transactions generate accounting journal entries automatically.
- Manual journals restricted to authorized Admin or Accountant users.
- Entries balance; monetary calculations use decimal, not binary floating-point. Posted financial records are auditable and never silently overwritten. Repeated synchronization cannot duplicate journals.

## Ownership and command flow
Finance owns Chart of Accounts, fiscal periods, journal lifecycle, debit/credit validation, posting/reversal, balances, reconciliation and financial reports. Source modules (Procurement, Sales, Courier Settlement, People, Expenses) own operational evidence and request a posting from Finance through an application-level contract with source identity, event type, effective/accounting date, amount/currency, actor and idempotency key. They do not write JournalEntry/JournalLine directly.

Recommended path:
1. Source use case validates and records immutable operational fact.
2. Application coordinator creates posting request based on approved event mapping.
3. Finance resolves approved account mapping and verifies period, Decimal amounts and balanced lines.
4. Persist source status, journal lines, audit reference and unique source posting identity in one DB transaction when synchronous/required.
5. For finite asynchronous/provider operations, persist outbox/reconciliation work in DB and apply with bounded idempotent retries. A visible pending/failure state and reconciliation report are required; no permanent worker is assumed.
6. Correct posted results by linked reversal/adjustment journal and operational correction, never edit posted lines in place.

## Event-to-accounting boundary (not final DR/CR map)
| Source event | Required design behavior | Confirmed constraints / open mappings |
|---|---|---|
| Purchase receipt | Record receipt/cost and generate applicable automatic accounting source event; match supplier payable/clearing lifecycle. | Receipt adds physical stock and changes shared WAC. Additional expense capitalization/allocation, invoice timing, payable/payment process and exact accounts are open. |
| Stock transfer dispatch/receipt | Record Inventory custody movements only. | Confirmed no accounting/financial transaction, profit effect or WAC/quantity change. |
| Order created / reservation / edit | Persist sales commitment/reservation; no completed sale/COGS posting solely from reservation. | Customer deposits/prepayments/physical store cash recognition needs policy. |
| Courier booking / dispatch | Record parcel and physical custody handover. | No revenue/COGS merely for provider booking or dispatch; item remains business-owned until delivered confirmation. |
| Employee-confirmed delivery line | Automatically request sale/revenue and COGS postings for actually delivered quantities; use order line price/discount and cost basis snapshots. | Confirmed delivered-only recognition; account mapping for shipping, discount, packaging, taxes, COD, cost and receivable timing open. |
| Courier Payment ID settlement | Reconcile gross collected, provider fees/return charges/deductions, and net payable/received to matched orders. | Fetch by Payment ID; multiple orders; preserve snapshots; unmatched separate; idempotency. Exact charge and deposit account treatment, partial/multiple settlements and bank proof open. |
| Return / exchange | Record physical inspection/inventory release separately from any financial correction. | Return cost basis, revenue reversal/refund, replacement price difference and whether initially refused goods affect revenue are open. |
| Expense | Record general or order-specific expense with category, date, store, method and employee; automatic applicable journal. | BRD demands packaging, courier, rent, utility, salary and other expenses; duplicate fee treatment and payment/tax evidence need policy. |
| Payroll | Snapshot payroll and send approved salary/advance/deduction/payable posting. | BRD requests basic attendance and salary; formulas, accrual/pay date, statutory deductions and period close remain open. |
| Manual journal | Authorized user enters reasoned balanced entry; Finance validates. | Only authorized Admin or Accountant may create; permission is backend enforced and action audited. Approval/period reopen process is open. |

## Important distinction: economic event vs cash settlement
Accrual accounting means revenue/expense recognition is not automatically the same event as collection/payment. Delivery confirmation and courier remittance are separate source events. Re-fetching a Payment ID refreshes provider evidence and reconciliation; it must not duplicate recognized revenue, COGS, courier charges, bank/cash receipt or journal. The BRD's simple order profit illustration is a management calculation, not a complete account mapping.

## Idempotency and audit contract
Use unique `(source module, source entity, source event/action)` or a stronger verified source idempotency key for every generated posting. Store source record ID and payload/rule version sufficient to explain how journal was derived. Enforce debit sum = credit sum at posting. Preserve draft/rejected/posted/reversed states and actor/time. Journal corrections use linked reversals and fresh posting keys. Report stale/unposted/pending events and reconcile totals back to source operations.

## Controls and reporting
- Finance period closes prevent ordinary backdated posts; reopen requires explicit authority and audit.
- Only posted entries feed official P&L/Balance Sheet; distinguish operational estimates or pending courier values from posted financial balances.
- Subledgers for receivables, payables, courier settlement and cash/bank must reconcile to GL.
- Store-level profit is a report dimension, but business-wide WAC remains the valuation rule. Store movement does not itself create a P&L event.
- Use exact decimal representation end-to-end and define BDT precision/rounding before implementation.

## Required owner decisions before finance implementation
See `docs/decisions/OPEN-DECISIONS.md`: chart/opening balances, order line value treatment, tax/VAT, payment/deposit and COD, provider charges, return/exchange and inventory valuation, purchase landed costs, journal period workflow, rounding, payroll and other cash/bank processes. Proposed mapping must be owner-approved before production posting.
