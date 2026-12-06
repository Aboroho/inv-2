# Verified toolchain baseline

Versions were queried from npm registry metadata on 2026-12-06 UTC before dependency installation; exact package versions are pinned in manifests and `pnpm-lock.yaml`. Recheck registry/provider support before major upgrades.

| Component | Pinned | Compatibility evidence / rationale |
|---|---:|---|
| Node.js local baseline | 22.22.3 observed | Next 16.5.0 requires Node >=20.9; NestJS core 12.6.3 requires Node >=20; Prisma/client 7.10.1 accept Node ^20.19, ^22.12, or >=24. Node 22.22.3 satisfies all. |
| pnpm | 12.26.0 | Workspace `packageManager` field and lockfile use this exact release; pnpm engine reports Node >=18. |
| Next.js | 16.5.0 | Registry `latest` stable tag at check; package engine Node >=20.9. |
| React / React DOM | 19.3.1 | Registry latest stable tags at check; exact versions locked. |
| NestJS core/common/platform | 12.6.3 | Registry latest stable tag at check; core requires Node >=20. |
| Nest CLI | 12.0.15 | Exact stable package pin; build verified on Node 22.22.3. |
| TypeScript | 6.0.3 | Registry stable release selected to satisfy Nest schematics 12.0.17 (`>=6.0`) and Next 16.5's `<6.1` TypeScript peer range. |
| Prisma CLI / client | 7.10.1 | Stable previous tag at check; registry `latest` was 8.0.0-rc.40, intentionally not used because it is a release candidate. Prisma 7 requires Node ^20.19/^22.12/>=24. |
| Swagger | @nestjs/swagger 12.1.3 | Exact pinned version; Nest app build and OpenAPI endpoint smoke-tested. |
| ESLint | 10.16.0 | Registry latest stable tag at check; compatible Next config peer `>=9`, Node engine >=20.19 or >=22.13; local Node 22.22.3 satisfies. |

The current toolchain builds and typechecks on the observed local runtime. Hostinger runtime availability is a separate, account-specific question; see `docs/deployment/hosting-compatibility.md`. Dependency installation is locked, but Prisma's schema-engine validation/generation could not complete in this sandbox because binary download host `binaries.prisma.sh` is outside the allowed egress host list. This is an environment limitation, not a passing Prisma check.
