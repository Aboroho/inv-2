# Hostinger Business Web Hosting compatibility report

Checked: **2026-12-06 UTC** using Hostinger Support documentation linked below. Provider features and plan quotas can change; verify in the account dashboard immediately before deployment. This report is evidence, not a guarantee of a specific account's entitlement.

## Findings for managed Node.js web/cloud hosting
- Hostinger support's current Node.js limits article lists Node runtimes 18/20/22/24 in its cron instructions; select a currently supported LTS runtime (Node 22 is the development baseline at bootstrap; verify actual dashboard list). The account plan must expose Node.js web applications.
- Next.js and NestJS can run as server-side Node.js applications, each as a separate managed Node app, with domain/API subdomain routing. Confirm the deployment UI's build/start contract and monorepo root/output configuration with the current Hostinger monorepo guide before release.
- Environment configuration is supported through app environment settings/config; keep secrets out of repo and restart/redeploy after config changes. Cron does not automatically inherit app environment; official instructions support explicit `--env-file` on Node 20.6+.
- Hostinger MySQL can be reached from an app on the hosting account; documentation explicitly uses `127.0.0.1` (not `localhost` for Node 17+) and port 3306. External/remote MySQL access has separate setup and is not assumed.
- Requests are stopped after **120 seconds**. Use asynchronous finite scheduled work for slow tasks; HTTP endpoints must return promptly or report accepted/pending work.
- A Node.js site runs as one long-running Node process; process/thread limits are shared across account sites. Article lists Business/Unlimited NPROC 120 and entry processes 60; a Next app can use roughly 10–11 threads. Capacity is shared and can cause 503s.
- Node cron jobs are supported for finite scripts on supported web/cloud plans; documentation says run in UTC and stop at 30 minutes. The separate general cron quota article reports Premium and above unlimited cron entries, while Single is limited to 2; Business is above Premium, but confirm account-specific limits. Avoid simultaneous CPU-heavy jobs.
- Unsupported/unsuitable for this design: inbound WebSockets, Docker/extra services, Redis, arbitrary listening ports, and always-running background worker processes. Some outbound WebSocket connections are described, but inbound server sockets are unsupported.
- Build runs with separate/higher limits than live apps but can still fail if too long. Exact CPU/memory quotas are plan/account-resource dependent; the cited Node limits page refers to plan limits, no numerical RAM/CPU guarantee was established here. Monitor panel and load-test in actual account.

## Architecture decision for shared hosting
Two ordinary Node web apps (web and API) plus Hostinger MySQL. No Redis/Docker/WebSockets/worker requirement. Use a MySQL-backed job/outbox/lease table when durable retry/scheduling is required; execute bounded, idempotent batches via scheduled finite Node cron script or protected, authenticated cron trigger. Store due work in DB; do not rely on `setInterval`, in-process queues or process memory. Enforce lock/lease and retries, concurrency limits, execution deadline below host limit, observability and manual replay. Do not execute long courier batch calls inside web request.

## Compatibility matrix
| Requirement | Shared-host status | Design/verification |
|---|---|---|
| Next SSR app | Supported as managed Node app in general; exact framework/deploy workflow must be confirmed | Separate app, production build/start; test monorepo deployment guide |
| Nest REST API | Compatible with standard Node process | Separate app/API domain; bind according to Hostinger adapter, not custom public ports |
| MySQL | Supported | Verify DB user/host/permissions; use `127.0.0.1` when local to plan |
| Env secrets | Supported through managed config | No Git secrets; verify build/runtime env visibility |
| Cron | Finite jobs supported, 30 minute cap per Node cron article | DB-backed scheduling; UTC, load env explicitly, verify quota and overlap locking |
| Long requests | 120 sec limit | Return quickly; durable background processing |
| Redis/Docker | Not supported as side services on shared Node plan | Avoid mandatory dependency; migrate to VPS/managed service if needed |
| WebSockets | Inbound unsupported | Polling/short API requests; migrate if real-time becomes essential |
| CPU/memory | Shared account plan limits; not numerically verified | Observe Hostinger metrics and load-test; migrate if workload exceeds limit |
| Always-on workers | Unsupported | Scheduled finite jobs; VPS/managed queue worker migration if needed |

## Migration trigger and portable alternative
If sustained CPU/memory, process quota, volume, 120-second windows, cron reliability, worker throughput or real-time needs exceed measured shared-host capacity, move API and worker to VPS/container or managed app platform, add managed Redis only if justified, and retain MySQL-compatible persistence/API contracts. Keep app startup independent of Hostinger APIs; config and cron entrypoints should be portable. Plan migration, backups and DNS cutover before limits are hit.

## Official references consulted
- [Hostinger Node.js limits for web and cloud plans](https://www.hostinger.com/support/hostinger-node-js-limits-for-web-and-cloud-plans/)
- [How to run cron jobs for Node.js websites at Hostinger](https://www.hostinger.com/support/how-to-run-cron-jobs-for-node-js-websites-at-hostinger/)
- [Connecting a Hostinger MySQL database to a Node.js application](https://www.hostinger.com/support/connecting-a-hostinger-mysql-database-to-a-node-js-application/)
- [Hosting limits for Cron Job creation](https://www.hostinger.com/support/1583765-how-many-cron-jobs-can-you-set-up-in-hostinger/)

Open verification: official Next.js/NestJS monorepo-specific deployment flow, exact Business plan runtime choices, per-account RAM/CPU, env visibility during builds, process count for two app deployments, DB connection ceilings and cron quotas need dashboard/manual verification before production. Avoid promising host capabilities not listed above.
