# External setup

## Existing Supabase–GitHub connection

Project `vaga-sob-medida` (`hkcdoseqybrtftdltplj`) is connected and healthy. The empty public schema was audited and the identity migration applied. The local ignored web environment is configured with its public URL and publishable key. The CLI remains unauthenticated; hosted operations used the Supabase connector. Existing repository/Vercel integration settings were not independently inspected.

Connect an authenticated Supabase connector or run `pnpm exec supabase login` locally. Never paste private tokens or service-role keys into chat or commit them. Put only the public URL and publishable key in `apps/web/.env.local` using `.env.example` names.

Before remote migration, confirm the intended development project and inspect existing schema/migrations. The migration creates `public.profiles` and `public.user_settings`; existing tables need conflict review. Never run `db reset` on hosted production.

Set the Auth site URL and exact redirect URLs for `/entrar` and `/nova-senha`. Require verification and 12-character passwords; configure hosted SMTP and test delivery. PKCE links should open in the browser that initiated the request.

`vercel.json` configures the workspace build, SPA rewrites and security headers. Vite accepts the VITE public names or the integration's `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_URL` and `SUPABASE_ANON_KEY`; only validated public URL/key values enter the bundle. No service-role fallback exists. The actual Vercel deployment and Auth settings are not verified.

## Local

Install/start Docker Desktop. Run `pnpm db:start`, `pnpm db:reset`, `pnpm test:db`, then `pnpm db:types`. Web uses port 5173, email preview 54324. Commit generated types only after migration verification.

`pnpm test:auth:live` exercises signup, captured confirmation email, session persistence, logout and recovery using local Supabase and [Mailpit](https://supabase.com/docs/guides/auth/testing-auth-flows). It refuses non-loopback targets and never sends fixture email externally. Close a running port-5173 web server first.

## Later milestones

No AI API, email domain/Cloudflare Worker or RSS connection is configured. No ingestion was verified live. These are not needed for M0; do not provision paid services prematurely.
