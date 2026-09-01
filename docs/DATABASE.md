# Database

PostgreSQL via Supabase. Migrations live in `supabase/migrations/`, applied in filename
(timestamp) order — never edit an applied migration; add a new one.

## Conventions

- **UUIDs internally** (`gen_random_uuid()`, `pgcrypto`) for every primary key.
- **Human-readable codes separately**, for operations/search/reporting — e.g.
  `WOW-CTR-0001` (contractor), `WOW-LOC-0048` (location), `WOW-SV-20260901-0041` (dated, service
  visit). Formatting/validation lives in `@wow/utils` (`packages/utils/src/codes.ts`); uniqueness
  and non-reuse is guaranteed by a Postgres sequence + trigger per entity type (added when that
  entity's table lands in Phase 1+), never by the application layer, because assignment must be
  race-safe under concurrent inserts from both web and mobile.
- **`organization_id` on every business table**, filtered by Row Level Security via
  `public.current_organization_id()` — see docs/SECURITY.md. This is the tenant-isolation
  boundary; there is no cross-organization query path.
- **Append-only where history matters** (`audit_logs`; later `clock_events`, `service_visits`
  corrections, `compensation_allocations`, `billing` records) — corrections are new rows that
  reference what they correct, never in-place overwrites. See BUSINESS_RULES §10.

## Phase 0 schema (current)

| Table | Purpose |
|---|---|
| `organizations` | Tenant root. `slug`, `status`. |
| `profiles` | Application user account, one row per `auth.users` row. `organization_id`, `role` (`user_role` enum: owner/manager/contractor/client_portal), `display_name`, `email`, `phone`, `status`. Distinct from the future `contractors` table — a contractor business record may exist without a login. |
| `audit_logs` | Append-only. `organization_id`, `actor_user_id`, `action`, `entity_table`, `entity_id`, `previous_value`/`new_value` (jsonb), `reason`, `created_at`. UPDATE/DELETE are blocked by both RLS (no policy grants them) and a trigger that raises unconditionally. |

Helper functions (`supabase/migrations/20260901120004_org_isolation_functions.sql`):
`current_organization_id()`, `current_user_role()`, `is_owner_or_manager()`, `is_owner()` — all
`SECURITY DEFINER`/`STABLE`, used by every RLS policy from here forward.

## Full entity list (target — MASTER_PROJECT_INSTRUCTIONS "DATABASE")

Evaluated and added phase-by-phase, not built ahead of the phase that needs them (see TASKS.md):

```
organizations, users, profiles                          — Phase 0 (done)
contractors, clients, communities, locations,
location_credentials, service_types, task_templates,
location_tasks, contracts, pricing_rules                — Phase 1
schedules, schedule_rules, routes, route_stops,
service_visits, service_visit_contractors,
service_visit_service_types, service_task_results,
clock_events, geolocation_events, supplies,
service_supply_usage, photos, incidents                 — Phase 2
compensation_rules, compensation_allocations,
billing_periods, invoice_records                         — Phase 5
notifications, sync_events                               — Phase 2/6 (offline-sync bookkeeping)
```

`location_credentials` gets its own access-audit table (who viewed which credential, when) when
it lands in Phase 1 — see docs/SECURITY.md "Sensitive access credentials".

## Critical structural decisions already locked in

- **`service_visit_contractors` is a join table, never a single `contractor_id` column on
  `service_visits`.** One visit, many contractor participations (BUSINESS_RULES §1). Each row
  gets its own clock-in/out and GPS trail (BUSINESS_RULES §3, "INDIVIDUAL TIME TRACKING").
- **Visit duration, actual contractor labor, and compensation hours are three separate
  computed/stored values, never collapsed into one column or derived by mutating another.**
  Mirrored in `@wow/types` (`VisitTimeSummary`) and enforced procedurally in
  `@wow/business-logic` once that package is populated (Phase 2/5).
- **Compensation rule hierarchy** (service-visit override → location → community → client →
  organization default) is recorded per allocation, not just applied — every
  `compensation_allocations` row (Phase 5) must record which rule actually fired.

## Regenerating TypeScript types

`packages/database/src/database.types.ts` is hand-authored to match the migrations as of Phase 0.
Once a live Supabase project exists:

```
pnpm --filter @wow/database gen:types
```

wraps `supabase gen types typescript --local`. After that, treat the file as generated — hand-edit
migrations, not the type file.
