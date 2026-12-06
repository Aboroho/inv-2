# ADR-003: Business-wide weighted average cost per variant

- Decision ID: ADR-003
- Title: Shared weighted average costing across stores
- Status: Accepted (explicit confirmed business decision)
- Date: 2026-12-06

## Context
Two stores hold inventory; stock transfers must not change aggregate quantity or value. Purchase history and receiving records remain traceable.

## Options considered
1. Store-specific weighted average.
2. FIFO valuation.
3. Business-wide weighted average per product variant.

## Decision
New purchase receipts update one business-wide weighted average cost for each variant, shared across stores. Transfers relocate inventory but do not update total quantity, average cost, or create financial transactions. Preserve individual purchase/receipt history and movement carrying cost.

## Consequences
Receipt costing requires transactional quantity/value updates and precise decimal math. Historical layers remain for audit; no store-level average. Exact landed-cost inclusion, rounding and corrections need business clarification.
