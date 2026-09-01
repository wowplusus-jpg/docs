# WOW Janitorial Tracking

Operational, reporting and billing source of truth for a commercial janitorial subcontracting
business — mobile field app, management web portal, and shared backend. See
`docs/PRODUCT_SPEC.md` for the full product spec and `TASKS.md` for current build status.

**Current phase: Phase 0 — Foundation.** No operational features (scheduling, service visits,
billing) exist yet — this phase is repository, environment, auth, database foundation, roles,
audit infrastructure, and the design-system foundation. See `IMPLEMENTATION_PHASES.md` and
`TASKS.md`.

## Structure

```
apps/web/        Management portal — Next.js (App Router), TypeScript, Tailwind
apps/mobile/     Field app for contractors — Expo (React Native), TypeScript, NativeWind
packages/        Shared TypeScript packages (types, database, auth, config, utils, design-system,
                 api, business-logic, reporting, routing)
supabase/        PostgreSQL migrations, local config, seed data
docs/            Architecture, database, security, reporting, compensation, offline-sync,
                 design-system, test-plan and assumptions documentation
business-data/   Landing zone for real business data being imported (see BUSINESS_DATA_DICTIONARY.md)
```

Full rationale in `docs/ARCHITECTURE.md`.

## Prerequisites

- Node.js 20+ (see `.nvmrc`)
- pnpm 9+ (`corepack enable` will pick up the pinned version from `package.json#packageManager`)
- [Supabase CLI](https://supabase.com/docs/guides/cli) for local backend development
- A Supabase project (local via `supabase start`, or a hosted project) and, for mobile, the Expo
  Go app or a simulator

## Getting started

```bash
pnpm install

# Backend — from the supabase/ directory
supabase start          # local Postgres + Auth + Storage
supabase db reset        # applies supabase/migrations + supabase/seed.sql

# Environment — copy and fill in real values (never commit the filled-in files)
cp .env.example apps/web/.env.local
cp .env.example apps/mobile/.env

# Apps
pnpm dev:web             # Next.js dev server
pnpm dev:mobile          # Expo dev server
```

`supabase start` prints local API URL / anon key / service-role key — that's what goes into the
`.env.local`/`.env` files above. See `.env.example` for what every variable is for.

Because this app has no public signup (see `docs/SECURITY.md`), create your first user via the
Supabase Studio Auth UI or the Auth admin API, setting `organization_id` (matching the seeded dev
org id in `supabase/seed.sql`), `role` and `display_name` in the user's metadata — the
`handle_new_user` trigger provisions the matching `profiles` row automatically.

## Common commands

```bash
pnpm typecheck   # tsc --noEmit across every package/app
pnpm lint        # ESLint across every package/app
pnpm test        # Vitest across every package that has tests (see docs/TEST_PLAN.md)
pnpm format      # Prettier, repo-wide
```

## Documentation

| File | Covers |
|---|---|
| `docs/PRODUCT_SPEC.md` | What this is, who it's for, the non-negotiable business rules |
| `docs/ARCHITECTURE.md` | Monorepo layout, stack rationale, data flow |
| `docs/DATABASE.md` | Schema conventions, current tables, full target entity list |
| `docs/SECURITY.md` | Auth, RLS, secrets, credential handling, audit log |
| `docs/ROUTING.md` | Mapping-provider abstraction, route data model |
| `docs/REPORTING.md` | Filter/group/metric vocabulary for the report builder |
| `docs/COMPENSATION.md` | Compensation methods, rule hierarchy, and billing |
| `docs/OFFLINE_SYNC.md` | Offline mutation envelope, sync-state contract |
| `docs/DESIGN_SYSTEM.md` | Color/type/spacing tokens, contrast verification |
| `docs/TEST_PLAN.md` | What's tested today, what's planned per phase |
| `docs/ASSUMPTIONS.md` | Decisions made where the source instructions left a choice open |

## Contributing

Internal project — no external contribution process yet. Follow `docs/ARCHITECTURE.md`'s
"Development discipline": read the phase you're in (`TASKS.md`), don't build ahead of it, and
update `docs/` alongside code changes that affect what those documents describe.
