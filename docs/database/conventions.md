# Database and Prisma conventions

- Use MySQL and Prisma; validate current Prisma major-version configuration before use. Explicit primary keys, foreign keys, referential actions, unique constraints and indexes are required.
- Model quantities as integer units unless documented fractional inventory exists. Monetary values/costs use suitable `Decimal(p,s)` precision; never JS `number` arithmetic for money. Define rounding policy and currency scale before implementation.
- Store UTC instants consistently; use explicit date-only types for business dates where appropriate. Add created/updated actor and timestamps where lifecycle warrants.
- Use immutable stock movement and posted journal history; mutable cached balances are projections and must reconcile to ledger. Preserve purchase receipt inputs and weighted average costing history.
- Prefer archive/soft-delete for reference records used historically; prevent deletion of referenced posted/operational records. Define retention and archival with BRD/privacy review.
- Add composite indexes for actual access patterns (store + SKU/status/date; order + line; provider idempotency keys). Avoid speculative indexes; document rationale.
- Multi-row stock, order and finance operations use a DB transaction. Design locking/conditional writes or serializable/optimistic version checks to prevent oversell and duplicate posts; retry only safe transient conflicts.
- Use idempotency keys and unique constraints at external import boundaries. Store raw integration response securely with retention/access limits and stable hashes; avoid secrets/PII in logs.
- Every migration includes purpose, affected data, lock/downtime risk, rollback/forward-recovery plan and verification. Review generated SQL; no destructive or production migration without explicit approval and backup.
- Seed only deterministic development/reference data, never fabricated business records in production. No seed strategy is implemented yet.
