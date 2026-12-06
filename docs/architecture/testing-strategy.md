# Testing strategy

- **Unit:** domain policies and application use cases (weighted-cost math, reservation, single-store fulfillment, line-level delivered quantities, journal balance, idempotent settlement mapping); no DB/network.
- **Integration:** Prisma repositories, transaction rollback/constraints, concurrent stock allocation, uniqueness/idempotency and migrations against disposable MySQL matching production major version.
- **API/contract:** Nest HTTP status/error/pagination/OpenAPI shape, DTO validation and server-side permission/store isolation.
- **External adapters:** contract fixtures based only on official provider documentation or sanitized real samples; assert retry, timeout and raw snapshot preservation. No fake success path.
- **Frontend:** component/form state and API error/loading states; end-to-end workflows after APIs exist.
- **Security/quality:** lint, TypeScript, dependency review, authz matrix and sensitive-data logging checks. Avoid asserting hidden UI equals access control.
- **Deployment smoke:** independent app build/start, health, configured CORS/API URL, DB connectivity, backup/restore rehearsal and cron execution.

Tests must be deterministic, isolate state and never use production data. Critical money and inventory use cases require tests for retries, conflicts, rollback and concurrent requests. Report what actually ran, with environment prerequisites.
