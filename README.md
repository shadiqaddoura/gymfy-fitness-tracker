# Gymfy

Mobile-first fitness web app for gymgoers in Jordan, in English and Arabic. This is the foundation only: Home, Workouts, Nutrition, Progress and Settings with clearly labelled sample data. There is no logging, authentication or database behaviour yet.

## Run

Requires Node.js 24 and pnpm 10.

```sh
pnpm install
pnpm --filter @workspace/gymfy run dev        # http://localhost:3000
pnpm --filter @workspace/gymfy run typecheck
pnpm --filter @workspace/gymfy run build
```

The web app needs no environment variables or secrets. `PORT` optionally changes its port. There is no lint script yet.

The repository also holds workspace scaffolding the web app does not use yet: an API server (`artifacts/api-server`), shared libraries (`lib/`, the database package needs `DATABASE_URL`) and a design sandbox (`artifacts/mockup-sandbox`).

## Layout

Inside `artifacts/gymfy/src`: `app` (routes), `features` (one folder per screen), `components` (shared UI and navigation), `i18n` (English and Arabic dictionaries, formatting), `lib` (saved language and appearance).
