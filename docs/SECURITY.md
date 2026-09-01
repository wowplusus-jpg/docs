# Security

## Principles

Authentication, role-based authorization, organization isolation, database RLS, protected
credentials, secure secrets, input validation, audit logs, secure file access, session
management, least privilege. Never expose privileged backend keys in web/mobile client code.

## Authentication

No public self-signup. Accounts are provisioned server-side (an owner/manager action, using the
Supabase Auth admin API with the service-role key) with `organization_id`, `role` and
`display_name` set in `raw_user_meta_data`. The `handle_new_user` trigger
(`supabase/migrations/20260901120007_handle_new_user_trigger.sql`) provisions the matching
`profiles` row and **fails loudly** — raises an exception — if `organization_id` is missing,
rather than defaulting a new account into the wrong tenant or an orphaned state.

## Authorization — two layers, RLS is authoritative

1. **Row Level Security (Postgres)** is the real enforcement boundary. Every business table
   carries `organization_id`; policies filter on `public.current_organization_id()`
   (`SECURITY DEFINER`, reads `profiles` for the calling `auth.uid()`). A bug in application code
   must never be the only thing standing between one organization's data and another's.
2. **`@wow/auth`'s `requireRole`/`requireCapability`** (`packages/auth/src/rbac.ts`) is
   defense-in-depth in server actions/route handlers — fast, readable failure with a clear error,
   but explicitly documented as *not* a substitute for RLS.

Capabilities are defined per role in `@wow/types` (`ROLE_CAPABILITIES`): contractors do not see
financial data (billing, compensation) unless a future rule explicitly grants it.

## Organization isolation

`organizations` and `profiles` RLS policies (`20260901120005_organizations_policies.sql`,
`20260901120006_profiles_policies.sql`) are the template every Phase 1+ table's policies follow:
select/update scoped to `organization_id = current_organization_id()`, write access narrowed
further by role via `is_owner_or_manager()` / `is_owner()`.

## Secrets

- `NEXT_PUBLIC_*` / `EXPO_PUBLIC_*` variables are the **only** ones safe to reach a browser or
  mobile bundle — see `.env.example`. Everything else (`SUPABASE_SERVICE_ROLE_KEY`,
  `SUPABASE_DB_URL`, `SUPABASE_JWT_SECRET`, `MAPBOX_ACCESS_TOKEN` server-side) is validated by
  `@wow/config`'s `serverEnvSchema` and must only be read in a server context (Next.js route
  handler/server action, or a Supabase edge function).
- `@wow/database`'s `createServiceRoleClient()` throws if called where `typeof window !==
  'undefined'` — a deliberate runtime guard against accidentally shipping the service-role key to
  a client bundle.
- Never commit a populated `.env`/`.env.local` file. `.gitignore` excludes them; `.env.example`
  documents every variable without values.

## Sensitive access credentials

Door/gate/alarm/lockbox codes and similar (`location_credentials`, Phase 1) are modeled as a
**separate table from `locations`**, never inline fields on the location record, so they can carry
their own RLS policy and their own access log independent of general location visibility. Every
read must be logged: who viewed it, when, which location (a `credential_access_logs` table,
added alongside `location_credentials` in Phase 1). Restricted credentials must never appear in
invoices, client-facing reports, generic exports, or public PDFs — reporting/export code paths
(Phase 4+) must explicitly allow-list which columns are exportable, not deny-list credential
fields (an allow-list fails safe; a deny-list doesn't).

## Audit log

`audit_logs` (Phase 0, see docs/DATABASE.md) is append-only: no RLS policy grants UPDATE/DELETE,
and a trigger (`reject_audit_log_mutation`) raises unconditionally on either — belt-and-suspenders
against a service-role caller bypassing RLS. Every clock adjustment, service/task correction,
compensation/billing change, credential view, and schedule/assignment change must write a row here
(previous value, new value, actor, timestamp, reason) once the corresponding Phase 1+ feature
exists.

## Input validation

Server-boundary validation uses Zod (already the pattern in `@wow/config`'s env schemas). Any
Phase 1+ mutation exposed as a server action / route handler validates its input with a Zod schema
before it reaches a Supabase call — RLS is the data-access boundary, Zod is the shape/boundary
validator in front of it.

## Session management

Web: `@supabase/ssr` cookie-based sessions, refreshed on every request by
`apps/web/middleware.ts` (`updateSession`), which also redirects unauthenticated requests to
`/login` for any non-public path. Mobile: session persisted to `AsyncStorage`
(`apps/mobile/lib/supabase.ts`), refreshed automatically by the Supabase client.

## Local development

Seed data (`supabase/seed.sql`) intentionally does **not** create `profiles` rows, because a
matching `auth.users` row must exist first with a properly hashed password — create local test
users via the Supabase CLI/Studio or the Auth admin API, with `organization_id` in
`raw_user_meta_data` set to the seeded dev organization's id.
