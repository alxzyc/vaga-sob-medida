# Operations

Build with `pnpm install --frozen-lockfile`, `pnpm check`, `pnpm format:check`. Deploy `apps/web/dist` only after backend and CI gates. Set public Supabase build variables and `APP_ENV=production`. `_headers`/`_redirects` need compatible hosting or equivalent host configuration. No hosting was provisioned or deployed.

Migrations are forward-only. Audit existing targets first. Reset/pgTAP run against disposable development databases; fixture transaction rolls back. Generate types from the migrated schema. Local backend is blocked by missing Docker.

Frontend rollback redeploys the previous verified immutable build. Database rollback needs a reviewed corrective migration, never destructive reset. No release tag yet.

Rotate keys through Supabase settings and rebuild clients. Never ship secret/service-role keys. No AI/email keys in use. Auth UI errors are generic; diagnose through redacted platform logs, never capture passwords/tokens.

Queues, retries, dead letters, workers and privacy lifecycle are not implemented. Add operational procedures with their milestones, not speculative commands.
