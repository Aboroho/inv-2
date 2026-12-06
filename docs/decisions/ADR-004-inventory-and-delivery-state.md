# ADR-004: Explicit inventory custody and line-level delivery

- Decision ID: ADR-004
- Title: Separate physical/reserved/courier/return states; recognize delivered quantities only
- Status: Accepted (explicit confirmed business decision)
- Date: 2026-12-06

## Context
Reservations, partial delivery, courier returns and physical receiving occur at different points. Collapsing courier statuses into stock/order states risks premature sales or restocking.

## Options considered
1. Single mutable stock/order status.
2. Separate movement/custody ledger, order line quantities/outcomes and provider tracking snapshots.

## Decision
Track physical, reserved, available, transfer-in-transit, courier custody, return-awaiting-inspection and damaged states distinctly. Track ordered/delivered/returned/outstanding per order line. Only confirmed delivery recognizes sales/COGS; physical receipt plus successful inspection gates sellable returned stock. Courier tracking is separate from internal order status.

## Consequences
More explicit transitions and reconciliation are needed. Phase 01 domain workflows are documented in `docs/architecture/domain-workflows.md` and `docs/business/`; quantity semantics, return valuation, exchange commercial policy and discrepancy handling remain open in `OPEN-DECISIONS.md`. Domain use cases and transaction boundaries must prevent overselling/duplicate movements.
