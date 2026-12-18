# vagasobmedida

A personal career workspace in Brazilian Portuguese. Currently **M0 foundation**, not the complete career product. Authentication forms, responsive shell, themes, identity migration and test harnesses exist. Profiles, jobs, matching, AI and resumes await the backend foundation gate.

## Run

Use Node 24 LTS and pnpm 11.25.0.

```sh
pnpm install
pnpm dev
```

Open http://127.0.0.1:5173. Without Supabase configuration the app displays an honest setup state, with no fictional data. Copy `.env.example` to `apps/web/.env.local`, then set the public URL and publishable key. Never expose service-role keys.

With Docker Desktop running:

```sh
pnpm db:start
pnpm db:reset
pnpm test:db
pnpm db:types
```

Local confirmation emails appear at http://127.0.0.1:54324.

## Verify

```sh
pnpm check
pnpm exec playwright install chromium
pnpm test:e2e
pnpm format:check
```

Read [status](docs/DEVELOPMENT_STATUS.md), [architecture](docs/ARCHITECTURE.md), [external setup](docs/SETUP_EXTERNAL.md) and [test matrix](docs/TEST_MATRIX.md). Linking Supabase to GitHub does not automatically supply credentials to a local checkout.
