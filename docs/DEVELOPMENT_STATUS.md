# Development status

## Baseline — 2026-12-18

Audit found only a 17-byte README and Git metadata. No application, manifest, configuration, database, dependencies, tests or docs existed. Remote is `alxzyc/vaga-sob-medida`. No local application environment file or Supabase environment-variable names were present. User named the app `vagasobmedida` and authorized pushing to GitHub.

Workstation: Node 26.13.1, pnpm 11.25.0. CI targets Node 24 LTS. Local Docker is absent. GitHub CI successfully ran Supabase, reset, ten pgTAP assertions and type generation. After the user changed the connector account, project `hkcdoseqybrtftdltplj` (`vaga-sob-medida`) was located. Its public schema and migration history were empty. Migration `20261218033514_identity` was applied, both tables were confirmed RLS-enabled and eight policies exist. No user records were created remotely. Local browser configuration uses its publishable key in an ignored environment file.

## Ledger

| Feature                                       | Status      | Evidence                                                                     |
| --------------------------------------------- | ----------- | ---------------------------------------------------------------------------- |
| Branding/workspace                            | implemented | Manifests, title, central catalog                                            |
| Typecheck/lint/build                          | tested      | Commands passed 2026-12-18                                                   |
| Auth form behavior                            | tested      | `apps/web/src/pages/auth-page.test.tsx`: five tests; provider mocked         |
| Credentials/public-key guard/locale           | tested      | `packages/core/src/config.test.ts`: five tests                               |
| Actual signup/confirmation/login/reset/logout | partial     | SDK implemented, live service unavailable                                    |
| Responsive light/dark setup shell             | tested      | `e2e/foundation.spec.ts`: desktop/mobile checks with axe, 2026-12-18         |
| Identity schema/RLS/FK                        | blocked     | Migration and ten pgTAP assertions authored; Docker absent                   |
| Generated database types                      | blocked     | Await migrated database; no fabricated substitute                            |
| CI                                            | implemented | `.github/workflows/ci.yml`; remote execution pending                         |
| Dependency audit                              | tested      | `pnpm audit --prod --audit-level high`: no known vulnerabilities, 2026-12-18 |
| Deployment headers                            | implemented | `_headers`; host enforcement not tested live                                 |
| M1 Profile/Fact Catalog                       | not_started | M0 gate pending                                                              |
| M2 Manual jobs                                | not_started | M1 dependency                                                                |
| M3 AI/matching                                | not_started | M2 dependency                                                                |
| M4 Resume engine                              | not_started | M3 dependency                                                                |
| M5 Editor/PDF                                 | not_started | M4 dependency                                                                |
| M6 Discovery                                  | not_started | M5 dependency                                                                |
| M7 Career management                          | not_started | M6 dependency                                                                |
| M8 Hardening/privacy                          | not_started | M7 dependency                                                                |

M0 is **partial**. No milestone tags. Component mocks are test-only. No application AI provider or fictional accounts/jobs/statistics exist.

Latest local checks: `pnpm check` passed (11 tests, typecheck, lint, build, boundaries and bundle scan); `pnpm test:e2e` passed 4/4; `pnpm format:check` passed. Configured JavaScript gzip: 195.5 KiB including lazy routes (unconfigured setup build: 143.4 KiB). No LCP or database latency measurement is claimed. Browser screenshots were inspected at desktop and mobile sizes. Date: 2026-12-18.

Update to ledger: identity schema/RLS/FK is **tested** in [CI run 50217484871](https://github.com/alxzyc/vaga-sob-medida/actions/runs/50217484871), all ten pgTAP assertions passed. Generated database types are **implemented**, downloaded from that run's artifact and wired to the Supabase client. CI is **tested** for that revision (frontend, database and gitleaks all passed). New live-auth browser coverage (`pnpm test:auth:live`) is authored and awaiting the next CI run. It uses real local Supabase and Mailpit, never a hosted database. Vercel build/SPA/security configuration is implemented, not deployed or verified live.

## Next gate

Run the new real confirmation/recovery browser test and verify hosted Auth redirect/SMTP configuration. Continue to M1 only after the M0 exit gate is met. This repository remains a partial product, with M1–M8 not started.
