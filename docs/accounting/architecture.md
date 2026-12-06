# Accounting architecture — domain analysis

This document summarizes confirmed accounting constraints and Finance ownership. The event-by-event posting boundary and unresolved mappings are specified in [`event-posting-architecture.md`](event-posting-architecture.md). There is no accounting implementation or schema yet.

## Confirmed user decisions
- Full double-entry accounting foundation.
- Base currency BDT; financial year July–June; accrual method.
- Automatic journal generation for applicable business transactions.
- Manual journals only by authorized Admin or Accountant users.
- All financial transactions balance. Use Decimal end-to-end, never JavaScript floating-point money.
- Repeated API synchronization must not create duplicate accounting entries. Preserve audit history; posted records are not silently overwritten.

## Ownership and interaction
Finance owns Chart of Accounts, accounting periods, journal lifecycle/post/reversal, balanced lines, posting controls, account balances, subledger reconciliation and financial reporting. Procurement, Sales, Courier Settlement, Expenses and People own operational source facts and invoke approved Finance posting contracts; no external module writes journal rows directly. Reports derive financial statements from posted journals and clearly mark pending or unposted operations.

A source event is posted with a unique source identity/idempotency key. Debits must equal credits before posting. Corrections use linked reversals/adjustments and retain the original. Provider re-fetch can add an immutable snapshot and update reconciliation state but cannot duplicate an economic journal.

## Event rules confirmed vs pending
- Inter-store transfers only relocate inventory and must create **no** financial transaction.
- Order creation, reservation, courier booking and dispatch do not by themselves count as confirmed delivery or completed sale/COGS.
- Employee-confirmed delivered quantities are the only quantities recognized as completed sales and COGS; exact account mapping, charges, taxes and order arithmetic remain subject to owner-approved policy.
- Purchase receipt updates inventory quantity and shared business-wide variant WAC. Payable/inventory posting and additional purchase expense capitalization require approved policy.
- Courier settlement and order revenue/delivery are distinct accrual events; fetched gross/fees/deductions/net must reconcile without duplicate posting.

## Explicitly unresolved
Chart/account codes/opening balances; monetary scale/rounding; taxes/VAT; discount/shipping/packaging/COD treatment; refund/return/exchange accounting; purchase invoice/AP and additional-cost allocation; courier fees and cash/bank reconciliation; payroll rules; fiscal-period close/reopen and approval workflow. The July–June year and Admin/Accountant manual-journal restriction are confirmed, not open. See `docs/decisions/OPEN-DECISIONS.md`.
