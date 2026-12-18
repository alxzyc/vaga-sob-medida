# Test matrix

Foundation tests: five core tests (`packages/core/src/config.test.ts`), five auth component tests (`apps/web/src/pages/auth-page.test.tsx`), and two browser cases on desktop/mobile (`e2e/foundation.spec.ts`). Browser cases cover setup, route recovery, themes, no horizontal overflow and axe WCAG checks. Auth calls are mocked in components only. Ten database assertions are authored in `supabase/tests/identity.test.sql` but not yet executed.

| Acceptance                 | Evidence                          | Status                |
| -------------------------- | --------------------------------- | --------------------- |
| A Core workflow            | None                              | not started           |
| B Personalization          | None                              | not started           |
| C Deduplication            | None                              | not started           |
| D Missing information      | None                              | not started           |
| E Hallucination prevention | None                              | not started           |
| F AI/source failure        | Auth test is not this acceptance  | not started           |
| G Isolation                | Identity-only pgTAP suite         | partial, not executed |
| H Explicit submission      | None                              | not started           |
| I PDF                      | None                              | not started           |
| J Background work          | None                              | not started           |
| K Prompt injection         | None                              | not started           |
| L Idempotency              | None                              | not started           |
| M Staleness                | None                              | not started           |
| N Description gate         | None                              | not started           |
| O Export/deletion          | None                              | not started           |
| P SSRF                     | None                              | not started           |
| Q Claim owner FK           | Identity FK only; no claims table | not started           |
| R No-AI baseline           | None                              | not started           |
| S Profile immutability     | None                              | not started           |
| T Webhook authenticity     | None                              | not started           |

Product invariants are not covered end to end. Invariant 8 has a pending identity harness; invariant 11 has partial public-config and bundle-scanner coverage. Neither is full acceptance.

Remaining M0 manual procedure on a disposable development instance: register two users, confirm email, login, reload session, logout, recover password, verify old-password rejection and new-password login. Record evidence as implemented (manual), not tested. Run migration reset, pgTAP and type generation separately.
