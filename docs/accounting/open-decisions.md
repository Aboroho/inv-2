# Accounting decisions requiring confirmation

This page is a focused index; `../decisions/OPEN-DECISIONS.md` is the authoritative open-decision register. Confirmed decisions are **not** open: full double-entry, BDT, July–June year, accrual, automatic journals for applicable transactions, Admin/Accountant restriction on manual journals, balanced records, Decimal-only money, and idempotent integration posting.

Outstanding accounting decisions include:
- approved Chart of Accounts, opening balances, source-to-account mapping and subledger reconciliation;
- cost capitalization/allocation of additional purchase expenses and WAC quantity/value treatment for owned custody states, returns and damages;
- delivery/refusal/return quantity semantics and return/exchange revenue/COGS/refund correction;
- order amount definitions (discount, shipping, packaging, COD, taxes/VAT) and reconciliation of BRD §12 example profit formula with accrual recognition;
- courier fees/deductions, multiple/partial settlements, bank receipt evidence and adjustment posting;
- supplier invoice/payable and purchase cost timing;
- BDT Decimal precision/rounding, close/reopen authority, manual-journal approval/audit process;
- payroll and legal deductions/posting.

No chart or production posting map should be fabricated. `event-posting-architecture.md` documents confirmed accounting event boundaries and proposed contract mechanics, clearly separating them from unapproved debit/credit mappings. New owner answers belong in the register and an ADR when architectural impact exists.
