# Web application

Independent Next.js App Router frontend. The browser communicates with the separately deployed NestJS API and never accesses MySQL directly.

Copy `.env.example` to `.env.local` for local development and set `NEXT_PUBLIC_API_BASE_URL` to the API's `/api/v1` base URL. Do not put secrets in `NEXT_PUBLIC_*` variables. Run `pnpm --filter @business/web dev`, `build`, `lint`, or `typecheck` from the workspace root. The current home page is a foundation placeholder; no business screens/auth flows are implemented.
