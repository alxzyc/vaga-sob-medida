# Security

Implemented: Zod validation, generic auth errors, public-key validation (reject server secrets and service-role JWTs), PKCE, route guards, RLS/FK migration, scoped grants, empty search_path for the identity trigger, React text escaping, deployment header template, bundle pattern scan and gitleaks CI.

Supabase SDK persists sessions. Preventing XSS is essential; no external HTML is rendered. `_headers` requires compatible hosting and must be verified after deployment. Custom backend domains require an explicit CSP adjustment. No production readiness or legal compliance is claimed.

RLS remains unexecuted. Setup-screen browser checks do not prove authenticated isolation. MFA UI, per-user rate limiting, SSRF protections, webhook authenticity, private document Storage, privacy export/deletion and rotation automation are not implemented. Hosted Auth must enable email verification, minimum 12-character passwords and leaked-password protection where available. Optional MFA requires enrollment/challenge UI as well as backend configuration.
