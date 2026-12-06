# Courier Payment ID settlement lifecycle analysis

Source: preserved BRD §11 and expected outcome §18. Confirmed provider: Steadfast. API contract is unverified and must be researched from current official provider docs before coding.

## Domain flow
1. Employee with permission creates/opens a settlement fetch using one Payment ID and optional internal note; no line-wise amount entry is required from employee.
2. Courier adapter invokes verified official Payment ID API outside a DB transaction. Provider auth/endpoint/schema/rate limits are not assumed here.
3. Persist fetch attempt result, timestamp, provider response/raw snapshot and immutable normalized snapshot. Invalid ID/network failure is visible and retryable; no fabricated successful state.
4. A Payment ID may contain multiple settlement lines/orders. Each line records provider order reference, amounts collected, delivery/return charges, other deductions and net payable only as provided/verified.
5. Match strictly using internal Order ID from verified response to internal order identity. A line with no match or ambiguous identity remains in an unmatched/exception list. Do not create orders from provider data or fuzzy-match.
6. For a match, update the current order settlement projection and retain old snapshots/differences. Multiple Payment IDs may relate to an order per BRD system rule; support multiple allocations once semantics are clarified.
7. Finance reconciles the gross amount, fees/deductions and net payable/cash/bank evidence through an idempotent posting contract. A re-fetch may add a new immutable source snapshot but cannot duplicate the same economic journal.
8. Authorized manual adjustment is stored as separate actor/date/reason/amount/type/note linked to payment and order when applicable. Never edit raw API response or represent manual value as provider-retrieved.

## Data reconciliation checks
- Payment-level orders count, gross collected, total delivery charge, return charge, other deductions and total net payable reconcile to normalized lines per provider contract.
- Matched + unmatched/ambiguous totals account for provider line count. Failed order matching does not stop valid matches in the same payment.
- Compare each snapshot with prior fetch; retain changed, added, removed, corrected, duplicate and unmatched provider lines as explicit diffs/review states. Provider's semantics for revised/removed settlement records must be verified.
- Use provider payment ID plus provider stable line/source ID or documented idempotency identity. If the provider offers no stable row identifier, propose a deterministic canonical hash from documented fields and protect ambiguous collisions with manual review—not an invented guarantee.
- Unique finance source key guards duplicate postings; corrections use reversal/adjustment rather than mutate posted journals.

## Data ownership
Courier module owns raw response/snapshot and provider-normalized line facts. Sales owns internal Order IDs and its current display projection; a composition-level use case matches and invokes approved Sales/Finance contracts. Finance owns economic posting and balances. Courier status never owns internal order status, inventory receipt, or delivery confirmation.

## Open questions
See `OPEN-DECISIONS.md`: partial/multiple Payment ID allocations per order, re-fetch changes/removals and reversal policy, bank receipt evidence and timing, unmatched/manual match approval, fee categories/tax, payment adjustment authorization and accounting, net-vs-gross order-level profitability, provider stable line identifiers and rate/error behavior. Resolve API facts only from official Steadfast documentation.
