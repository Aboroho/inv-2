# Deployment architecture

Initial target: Hostinger Business shared hosting with separately deployed Next.js frontend (`example.com`) and NestJS API (`api.example.com`) Node applications plus Hostinger MySQL. Each deployment builds from the monorepo in its own app context and must be independently startable, configured and monitored. Exact monorepo root/build/output/start settings require testing against Hostinger's current app UI/docs.

Use environment-specific variables for API origin, CORS allowlist, `DATABASE_URL`, auth/session keys and provider secrets. Validate required configuration on API startup. Never bake secrets into public `NEXT_PUBLIC_*` values. Set TLS/custom domains and secure proxy behavior through provider settings. Database migrations run as an explicit release step after backup and review; app startup must not unexpectedly mutate production schema.

Host limits: see `hosting-compatibility.md`. No Redis, inbound WebSockets, Docker or permanent workers. Use bounded, idempotent DB-backed scheduled processing for async work, with documented cron entrypoint and lease-based concurrency. If shared plan constraints become inadequate, migrate to VPS/managed runtime without changing REST contract or domain logic.
