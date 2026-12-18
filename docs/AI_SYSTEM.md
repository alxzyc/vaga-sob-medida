# AI system

Not implemented. No user/contact/job data is sent to an LLM. No AI credentials are needed for M0. Provider abstraction, prompts, budgets, deterministic fallback, claim verifier and evaluations belong to M3–M4.

Build configuration rejects `AI_PROVIDER=mock` with `APP_ENV=production`; there is no runtime mock. Before introducing one, enforce runtime mode and the prescribed persistent development banner. Test-only auth mocks are not product providers.
