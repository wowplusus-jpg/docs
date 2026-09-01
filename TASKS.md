# Tasks

Tracks status against `IMPLEMENTATION_PHASES.md`. Update this file in the same change that
completes or starts a task — it is the current source of truth for "what phase are we in," per
MASTER_PROJECT_INSTRUCTIONS' development discipline ("read TASKS.md" before implementing).

Legend: `[x]` done · `[~]` in progress / partial · `[ ]` not started

## Phase 0 — Foundation

- [x] Repository / monorepo (pnpm workspaces + Turborepo; `apps/*`, `packages/*`, `supabase/`, `docs/`, `business-data/`)
- [x] Environment configuration (`@wow/config` Zod schemas; `.env.example` at root and per-app)
- [x] TypeScript (strict, shared `tsconfig.base.json`, per-package configs)
- [x] Authentication (Supabase Auth, invite-only, `handle_new_user` trigger; web via `@supabase/ssr` + middleware; mobile via AsyncStorage-persisted session)
- [x] Database (`organizations`, `profiles`, `audit_logs` — see `docs/DATABASE.md`)
- [x] RLS / security (org-isolation helper functions + policies on every Phase 0 table; see `docs/SECURITY.md`)
- [x] Roles (`owner`/`manager`/`contractor`/`client_portal`; `@wow/types` capability matrix; `@wow/auth` RBAC helpers)
- [x] Audit infrastructure (`audit_logs`, append-only, enforced by RLS + trigger; web `/audit-logs` read view)
- [x] Design-system foundation (`@wow/design-system` tokens + Tailwind preset, shared by both apps; contrast-verified)
- [x] TASKS.md (this file)
- [x] Core documentation (`docs/*.md`, this session)

**Phase 0 status: complete**, pending real `pnpm install` + a live Supabase project to validate
end-to-end (see "Known gaps" below).

## Phase 1 — Master Data

- [ ] Organizations (admin UI — currently read-only via `/settings`)
- [ ] Clients
- [ ] Communities
- [ ] Locations
- [ ] Secure credentials (`location_credentials` + `credential_access_logs`, per `docs/SECURITY.md`)
- [ ] Contractors (business entity, distinct from `profiles`)
- [ ] Service Types
- [ ] Task Templates
- [ ] Supplies
- [ ] Import templates (CSV/XLSX, per `docs/ASSUMPTIONS.md` "Business data")
- [ ] `@wow/api` populated with queries/mutations for the above
- [ ] Web nav items currently marked "Phase 1" (`apps/web/app/(dashboard)/nav-config.ts`) go live

## Phase 2 — Operations

- [ ] Scheduling, recurring services, schedule rules
- [ ] Contractor assignments, multiple contractors per visit (`service_visit_contractors`)
- [ ] Routes, route stops, Today's Route (mobile)
- [ ] Service Visits (`service_visits`, statuses per `docs/PRODUCT_SPEC.md`)
- [ ] Clock In / Clock Out (`clock_events`) + GPS (`geolocation_events`)
- [ ] Tasks, Supplies usage, Notes, Photos, Incidents
- [ ] Offline synchronization (mobile) — implement `OfflineMutationEnvelope` end-to-end per `docs/OFFLINE_SYNC.md`
- [ ] `MapProvider` Mapbox implementation (`packages/routing`)
- [ ] `@wow/business-logic` recurrence expansion

## Phase 3 — Management

- [ ] Desktop calendar, route planner
- [ ] Service history
- [ ] Exception management
- [ ] Bulk management (locations, tasks, contractors, schedules, prices)
- [ ] Global search

## Phase 4 — Reporting

- [ ] `@wow/reporting` engine (filter/group/metric composition per `docs/REPORTING.md`)
- [ ] Required canned reports (Contractor, Community, Location, Service Type, Daily Route, Service Proof, Monthly Client, Supply Usage, Incident, GPS Exception, Billing, Compensation)
- [ ] PDF / Excel / CSV export, saved report configurations

## Phase 5 — Financial

- [ ] Client pricing, billing rules, billing periods
- [ ] Monthly reports, invoice support
- [ ] `@wow/business-logic` compensation allocation (per `docs/COMPENSATION.md`)
- [ ] Compensation reports
- [ ] Approval / locking (append-only corrections after lock)

## Phase 6 — Advanced

Not started; explicitly deferred until the contract-critical path (scheduling → reports → billing)
is operational, per IMPLEMENTATION_PHASES.md.

- [ ] Advanced route optimization
- [ ] Push notifications
- [ ] Inventory
- [ ] Quality inspections
- [ ] Client portal (`client_portal` role already modeled in `@wow/types`, unused until this phase)
- [ ] Accounting integrations
- [ ] AI
- [ ] Commercial SaaS features (multi-org membership — see `docs/ASSUMPTIONS.md`)
- [ ] App Store / Play Store hardening (real app icon/splash, signing, store listings)

## Known gaps to close before calling Phase 0 fully verified

- [ ] Run `pnpm install` against a real registry and fix any version-resolution issues (versions
      in this build were chosen deliberately but not installed in this environment).
- [ ] Provision an actual Supabase project (or `supabase start` locally), apply the migrations,
      and confirm `pnpm --filter @wow/database gen:types` matches the hand-authored
      `database.types.ts`.
- [ ] Create a first real invited user end-to-end and confirm the web login → dashboard flow and
      the mobile login → home flow both work against it.
- [ ] Wire up CI (see `docs/ASSUMPTIONS.md`) to run `pnpm typecheck && pnpm lint && pnpm test`.
