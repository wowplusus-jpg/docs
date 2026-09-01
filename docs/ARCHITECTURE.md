# Architecture

## Monorepo layout

```
apps/
  web/                Next.js 15 (App Router), React 19, TypeScript, Tailwind CSS
  mobile/              Expo (SDK 52) + Expo Router, React Native 0.76, NativeWind
packages/
  types/               Shared enums/branded types — the vocabulary both apps and the backend agree on
  database/            Supabase client factories + generated Database types
  auth/                RBAC helpers, session/profile resolution (framework-agnostic)
  config/              Zod-validated environment schemas (server / web-client / mobile-client)
  utils/               Code generation, duration/currency formatting, exhaustiveness helper
  design-system/       Design tokens (color/type/spacing) + Tailwind preset shared by both apps
  api/                 Typed data-access layer — empty until Phase 1
  business-logic/      Pure domain calculations (compensation, billing, recurrence) — empty until Phase 2/5
  reporting/           Multidimensional report-builder engine — empty until Phase 4
  routing/             Mapping-provider abstraction (Mapbox first) — empty until Phase 2
supabase/
  migrations/          SQL migrations, applied in filename order
  config.toml          Local Supabase CLI configuration
  seed.sql             Local dev seed data (never run against production)
docs/                  This directory
business-data/         Landing zone for real business data being imported (see BUSINESS_DATA_DICTIONARY.md)
```

Package manager: pnpm workspaces. Task runner: Turborepo (`turbo.json`).

## Why this stack

- **Supabase (Postgres + Auth + Storage + RLS)** gives one backend for both clients (BUSINESS_RULES
  §8), with Row Level Security as the *authoritative* tenant-isolation and access-control layer —
  not an app-layer convention that can be bypassed by a bug in one client. See docs/SECURITY.md.
- **Next.js App Router (web) + Expo Router (mobile)** — both are file-based routers with server/
  client component models close enough that patterns (loading/error boundaries, layout nesting)
  transfer directly, which matters when the same engineers work across both apps.
- **NativeWind + a shared Tailwind preset** — apps/web and apps/mobile consume the *same* design
  tokens (packages/design-system) so the visual system doesn't drift between platforms, without
  forcing React Native components to literally be React DOM components (they can't be).
- **TypeScript-source workspace packages, no per-package build step** — apps/web (via Next's
  `transpilePackages`) and apps/mobile (via Metro's default node_modules transform + the
  `watchFolders`/`nodeModulesPaths` config in `metro.config.js`) each transpile workspace packages
  directly from `src/`. This trades a marginally slower cold build for zero "did I forget to
  rebuild packages/types" bugs.

## A genuine cross-runtime constraint (read before touching design-system)

`tailwind.config.ts` (web) and `tailwind.config.js` (mobile) are loaded by Tailwind's own config
loader / NativeWind's Metro plugin — a *different* runtime than the app bundler, one that cannot
transpile a TypeScript package pulled in via a plain Node `require()`. For that reason
`packages/design-system/tailwind-preset.js` is hand-authored plain CommonJS (not compiled from
TS) and is the only thing either Tailwind config imports. Application code should still import
typed tokens from `@wow/design-system` (the TS entry, `src/index.ts`). If you change a color,
spacing or radius value, update **both** `tailwind-preset.js` and the matching `src/*.ts` file —
see docs/DESIGN_SYSTEM.md.

## Data flow

Every business fact is written once, in one table, and reused everywhere (MASTER_PROJECT_INSTRUCTIONS
"SOURCE-OF-TRUTH RULE"). Concretely: a clock event is a row in `clock_events` (added Phase 2); it is
never re-entered into a "contractor hours" table, a "location history" table, etc. — every report,
dashboard and compensation calculation reads (or aggregates) that same row.

## Environments

- **Local dev**: Supabase CLI (`supabase start`), `pnpm dev` runs both apps via Turborepo.
- **Env config**: `packages/config` validates `process.env` with Zod at startup and fails loudly
  on a missing/malformed variable rather than silently defaulting — see `.env.example`.

## Authentication

Invite-only (no public signup). A server-side process (owner/manager action, or an admin script)
calls Supabase Auth's admin API with `organization_id`, `role` and `display_name` in
`raw_user_meta_data`; a Postgres trigger (`handle_new_user`, see supabase/migrations) provisions
the matching `profiles` row atomically. See docs/SECURITY.md.

## Mapping

`packages/routing`'s `MapProvider` interface is the abstraction boundary
(MASTER_PROJECT_INSTRUCTIONS "Mapping: Provider abstraction... open to Google Maps, Apple Maps,
Waze, Spoke or future providers"). Neither app should call a mapping SDK directly outside of a
`MapProvider` implementation. The Mapbox implementation lands in Phase 2 alongside Routes.

## What Phase 0 deliberately does not include

Any table, screen or package content belonging to Phase 1+ (see TASKS.md). Phase 0 is
infrastructure: repo, env, TypeScript, auth, the `organizations`/`profiles`/`audit_logs` schema,
RLS, roles, and the design-system foundation.
