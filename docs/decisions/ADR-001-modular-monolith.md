# ADR-001: Modular monolith with independent frontend and API

- Decision ID: ADR-001
- Title: Modular monolith with independent frontend and API
- Status: Accepted (confirmed stack/architecture)
- Date: 2026-12-06

## Context
Business requires a centralized system but needs future portable hosting and independent API clients. Initial shared hosting discourages multiple always-on services.

## Options considered
1. Microservices with separately deployed domain services.
2. One tightly coupled full-stack app with browser/database coupling.
3. Modular monolith backend with distinct Next.js web and NestJS REST applications.

## Decision
Use pnpm workspace monorepo; separate independently deployable Next frontend and Nest backend. API uses NestJS, REST/OpenAPI and Prisma/MySQL; organize backend by cohesive domain modules, without empty placeholder modules. No microservices.

## Consequences
One deployable API simplifies transactions and deployment; module boundaries and dependency rules remain necessary. Web/API can deploy separately. Future extraction is possible only after stable contracts; no promise that extraction is free.
