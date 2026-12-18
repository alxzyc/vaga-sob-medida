# Database

The first migration defines `profiles` and `user_settings`, each with UUID ID/owner, UTC timestamps, `(id, user_id)` uniqueness and CRUD RLS. Settings references profiles through a composite owner FK. A trigger creates identity records on auth signup; its SECURITY DEFINER function has empty search_path and no public execute permission. Another trigger maintains updated_at. Auth user deletion cascades identity records. This is not the full privacy-deletion workflow.

Seed is empty. `supabase/tests/identity.test.sql` has ten assertions for creation, isolation, ownership transfer, anonymous denial and composite FK enforcement. It is not executed locally: Docker is unavailable. Generate actual types using `pnpm db:types` after reset and commit them. Jobs/indexes and the 10,000-job latency benchmark are not implemented or measured.
