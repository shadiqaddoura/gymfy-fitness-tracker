# Gymfy

Mobile-first workout and nutrition tracker for gymgoers in Jordan, in English and Arabic.

## Run & Operate

- `pnpm --filter @workspace/api-server run dev` — run the API server (port 5000)
- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from the OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- Required env: `DATABASE_URL` — Postgres connection string

## Stack

- pnpm workspaces, Node.js 24, TypeScript 5.9
- API: Express 5
- DB: PostgreSQL + Drizzle ORM
- Validation: Zod (`zod/v4`), `drizzle-zod`
- API codegen: Orval (from OpenAPI spec)
- Build: esbuild (CJS bundle)

## Where things live

- `artifacts/gymfy` — the web app (Next.js App Router). `src/app` routes, `src/features/<feature>` screens, `src/components` shared UI, `src/i18n/dictionaries` all interface strings, `src/app/globals.css` theme

## Architecture decisions

- Gymfy uses Next.js (user requirement), not Vite, although its artifact was created from the React + Vite type; production runs `next start`.
- Language and theme are cookies read on the server, so the first render has the right direction and theme.

## Product

Shell only: Home, Workouts, Nutrition, Progress, Settings, with labeled sample data. Logging, calculations, AI, auth, payments and database are deferred until after user research.

## User preferences

_Populate as you build — explicit user instructions worth remembering across sessions._

## Gotchas

- Keep `devIndicators: false` in Gymfy's Next config; the dev badge covers the Home tab on phones.

## Pointers

- See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details
