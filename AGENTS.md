# vagasobmedida engineering guide

The app is **vagasobmedida**. UI is Brazilian Portuguese, centralized in `apps/web/src/messages.ts`. Source, identifiers, logs and technical docs use English.

## Setup and checks

Use Node 24 LTS and pnpm 11.25.0. `pnpm install`, then `pnpm dev`. Copy `.env.example` to `apps/web/.env.local` for public Supabase configuration. No secret keys in browser environment variables.

- `pnpm check`: strict typecheck, ESLint, import boundaries, unit/component tests, build, secret-pattern scan.
- `pnpm format:check`: formatting; `pnpm format` fixes formatting.
- `pnpm test:e2e`: desktop/mobile Chromium and axe checks. First run `pnpm exec playwright install chromium`.
- `pnpm db:start`, `pnpm db:reset`, `pnpm test:db`: local Supabase and pgTAP; requires Docker.
- `pnpm db:types`: generate types from the migrated database; never handwrite generated types.
- `pnpm test:auth:live`: real local Supabase/Mailpit browser auth; loopback-only, requires Docker stack and a free port 5173. Setup-only browser tests use port 5174 with empty public configuration.

## Rules

Core is pure, zero I/O. Feature packages may import only core; no packages import apps. Business rules do not belong in UI. PostgreSQL is the source of truth; require RLS and composite owner foreign keys. Do not replace Supabase with localStorage persistence. LocalStorage currently stores only theme and SDK-managed session.

Use Conventional Commits and `codex/` branches. Preserve user changes. No milestone tags before exit tests pass. Record evidence in `docs/DEVELOPMENT_STATUS.md`. M0 requires real auth, fresh migrations and two-user isolation before M1 starts. A verification branch is not a completed milestone. CI database checks must pass before merge.

No fictional production data, invented qualifications, unsupported claims or automatic applications. Future AI mocks require development/demo mode and the prescribed visible banner. Never print secret values or log personal data, prompts or completions.
