# Development status

## Baseline — 2026-12-18

Audit found only a 17-byte README and Git metadata. No application, manifest, configuration, database, dependencies, tests or docs existed. Remote is `alxzyc/vaga-sob-medida`. No local application environment file or Supabase environment-variable names were present. User named the app `vagasobmedida` and authorized pushing to GitHub.

Workstation: Node 26.13.1, pnpm 11.25.0. CI targets Node 24 LTS. Supabase CLI was installed locally. `pnpm db:start` fails: Docker and Podman absent. `supabase projects list` fails: AccessTokenRequiredError. User reports a new Supabase–GitHub connection, which has not exposed a local project ID or authenticated access. No remote database has been modified.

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

Final local checks: `pnpm check` passed (10 tests, typecheck, lint, build, boundaries and bundle scan); `pnpm test:e2e` passed 4/4; `pnpm format:check` passed. Total JavaScript gzip: 143.4 KiB including lazy routes. No LCP or database latency measurement is claimed. Browser screenshots were inspected at desktop and mobile sizes. Date: 2026-12-18.

## Next gate

Use an accessible development Supabase instance, run fresh migrations and pgTAP, generate types, exercise real confirmation/recovery and verify remote CI. A frontend build does not satisfy backend or full-product acceptance.
