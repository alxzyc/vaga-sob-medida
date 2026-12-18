# Architecture

Two workspace packages exist: React/Vite SPA in `apps/web`, pure Zod schemas and formatting/configuration helpers in `packages/core`. Router lazy-loads auth, overview and settings. TanStack Query is initialized for later persisted queries; no fictional queries exist. React Hook Form uses core schemas. Button uses the shadcn/Radix Slot pattern.

Supabase Auth SDK uses public configuration and PKCE. Route guards wait for session initialization and fail closed. SQL RLS is the server authorization boundary. Identity tables exist as a migration, not yet applied. No Edge Function or always-on backend is implemented.

All UI messages are centralized. Theme uses CSS tokens and device-local preference; database synchronization is not implemented. Feature navigation is explicitly unavailable until its milestone. Boundary lint prevents packages importing apps or violating internal dependency direction. AI, ingestion and PDF packages will be introduced only in their milestones.
