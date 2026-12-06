# ADR-002: Shared-hosting-compatible deployment

- Decision ID: ADR-002
- Title: Hostinger Business shared hosting as initial target
- Status: Accepted (target supplied by user); provider feature assumptions require validation
- Date: 2026-12-06

## Context
User targets separate Node.js apps and MySQL on Hostinger Business Web Hosting, while requiring provider portability. Shared hosting has request/process limits and does not support persistent workers/Redis/Docker/inbound WebSockets per current provider documentation.

## Options considered
1. Require VPS/container and worker infrastructure immediately.
2. Target Hostinger shared plan with standard Node processes and finite cron work, portable configuration.
3. Serverless-only architecture.

## Decision
Keep runtime to portable Node.js HTTP applications and MySQL; no mandatory Redis, Docker, inbound WebSockets or permanent worker. Use DB-backed durable jobs and bounded scheduled execution where appropriate. Recheck current account capabilities before deployment.

## Consequences
Async operations need idempotent finite jobs and observable retry state. Throughput and request time are constrained; migrate workers/API to VPS/managed platform if measured needs exceed limits. Exact memory/CPU/account entitlements remain unverified.
