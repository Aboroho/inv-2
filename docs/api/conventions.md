# REST and OpenAPI conventions

- Prefix `/api/v1`; version additions are additive where feasible. Breaking changes require a new version, migration/deprecation notice and a supported transition window.
- OpenAPI is generated from actual Nest routes/DTOs. Never publish hypothetical endpoints as implemented API. Swagger UI currently serves `/api/docs` and must be secured or disabled as appropriate in production.
- DTO validation: whitelist, transform deliberately, reject unknown fields for mutation routes; validate domain invariants in use cases too.
- Use consistent success/error shapes and stable machine-readable error codes; avoid leaking stack traces, SQL or secrets. Map validation, auth, conflict, not-found and unexpected errors consistently. Document HTTP statuses per route.
- Lists: standard `page`/`pageSize` (bounded), deterministic sort with allowlisted fields, filters explicitly documented. Cursor pagination may be chosen for high-volume ledgers; do not mix silently.
- Auth scheme and permission scopes must be explicitly documented per operation; store scope is enforced in backend query/policy.
- Mutation retries: define idempotency behavior/key scope and retention before exposing critical order, stock, courier or finance commands. Conflict responses must be actionable and safe to retry.
- CORS allowlist must be explicit per environment. API base URL is configurable, never inferred from an unsafe request header.
- API deprecation policy: announce in docs/changelog, provide dates and replacement, measure usage when telemetry exists, then remove only after user-approved window.
