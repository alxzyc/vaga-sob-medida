# External setup

## Existing Supabase–GitHub connection

User reports connecting Supabase to `alxzyc/vaga-sob-medida`. Repository integration does not automatically expose local credentials. No project ID or public configuration was found; CLI is unauthenticated. Inspect the connected project and deployment settings before relying on automatic migrations.

Connect an authenticated Supabase connector or run `pnpm exec supabase login` locally. Never paste private tokens or service-role keys into chat or commit them. Put only the public URL and publishable key in `apps/web/.env.local` using `.env.example` names.

Before remote migration, confirm the intended development project and inspect existing schema/migrations. The migration creates `public.profiles` and `public.user_settings`; existing tables need conflict review. Never run `db reset` on hosted production.

Set the Auth site URL and exact redirect URLs for `/entrar` and `/nova-senha`. Require verification and 12-character passwords; configure hosted SMTP and test delivery. PKCE links should open in the browser that initiated the request.

## Local

Install/start Docker Desktop. Run `pnpm db:start`, `pnpm db:reset`, `pnpm test:db`, then `pnpm db:types`. Web uses port 5173, email preview 54324. Commit generated types only after migration verification.

## Later milestones

No AI API, email domain/Cloudflare Worker or RSS connection is configured. No ingestion was verified live. These are not needed for M0; do not provision paid services prematurely.
