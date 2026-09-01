# Changelog

All notable changes to this project are documented here. Format loosely follows
[Keep a Changelog](https://keepachangelog.com/).

## [Unreleased]

### Added — Phase 0: Foundation

- Monorepo scaffold (pnpm workspaces + Turborepo): `apps/web`, `apps/mobile`,
  `packages/{types,database,auth,config,utils,design-system,api,business-logic,reporting,routing}`,
  `supabase/`, `docs/`, `business-data/`.
- Shared TypeScript vocabulary (`@wow/types`): roles/capabilities, business codes, service-visit
  statuses, compensation/billing methods, geofence statuses, task frequencies, credential types,
  offline sync envelope.
- Supabase schema: `organizations`, `profiles` (with `user_role` enum), append-only `audit_logs`;
  org-isolation RLS helper functions and policies; invite-only `handle_new_user` provisioning
  trigger.
- `@wow/auth`: current-profile resolution + RBAC guards (`requireRole`/`requireCapability`),
  framework-agnostic (used by both apps).
- `@wow/design-system`: WCAG AA–verified color tokens (60/30/10 system), type scale, spacing/
  radius scale, shared Tailwind preset.
- `apps/web`: Next.js App Router shell — invite-only login, session-refresh middleware,
  authenticated dashboard shell with phase-gated navigation, read-only Settings and Audit Logs
  pages.
- `apps/mobile`: Expo Router shell — login screen, session-gated navigation, authenticated home
  screen.
- Unit tests (`vitest`) for `@wow/utils` and `@wow/auth`'s RBAC logic.
- Core documentation: `docs/{PRODUCT_SPEC,ARCHITECTURE,DATABASE,SECURITY,ROUTING,REPORTING,
  COMPENSATION,OFFLINE_SYNC,DESIGN_SYSTEM,TEST_PLAN,ASSUMPTIONS}.md`, `TASKS.md`.

### Removed

- The repository's prior contents: an unused, unmodified Mintlify documentation-site starter
  template (no product content), replaced per explicit instruction.
