# Assumptions

Decisions made where the source instructions (MASTER_PROJECT_INSTRUCTIONS.md,
IMPLEMENTATION_PHASES.md, BUSINESS_RULES.md, BUSINESS_DATA_DICTIONARY.md, PROJECT_STRUCTURE.md)
left a choice open. Flagged here for owner review rather than silently baked in — per
BUSINESS_RULES' own instinct to "preserve uncertain data for review, never silently discard."

## Repository

**Assumption**: this GitHub repository (`wowplusus-jpg/docs`) previously held an untouched
Mintlify documentation-site starter template with zero real content. On explicit instruction, it
was fully replaced with the product monorepo described in PROJECT_STRUCTURE.md. If a separate
"docs-only" repository was actually intended for something else, that decision has already been
made and executed — this note exists so it isn't silently forgotten.

## Tooling choices not specified by the source documents

- **Package manager / task runner**: pnpm workspaces + Turborepo. The instructions said "prefer a
  monorepo" and listed the package layout, not the tooling to manage it. pnpm's strict
  node_modules and native workspace support, plus Turborepo's task graph, are a common, low-risk
  choice for this shape of repo — revisit only if it becomes a real friction point.
- **Next.js 15 / React 19 (web), Expo SDK 52 / React Native 0.76 / React 18.3 (mobile)**:
  current-generation stable versions as of this build. The React version split is not a stylistic
  choice — Expo SDK 52 / RN 0.76's own peer dependencies require React 18.x (verified via
  `pnpm install`'s peer-dependency warnings during this build); Expo's React 19 support arrives in
  a later SDK. Revisit the mobile React version when upgrading the Expo SDK.
- **NativeWind for mobile styling**: chosen specifically so `packages/design-system`'s Tailwind
  preset is the *literal same* source for both platforms (see docs/DESIGN_SYSTEM.md), rather than
  hand-porting tokens into RN `StyleSheet` objects. Not mandated by the source instructions, but
  directly serves their "one visual system" intent.
- **`exactOptionalPropertyTypes` is off** in `tsconfig.base.json`, despite being a stricter/more
  correct setting in principle. It was on initially and reverted after `pnpm typecheck` produced
  genuine, reproducible failures against `@supabase/supabase-js`'s and the Supabase-generated
  `Database` type's optional-property shapes (`field?: Type`, without `| undefined`) — a known
  friction point between that setting and Supabase's codegen conventions, not something worth
  hand-patching around in a type file (`database.types.ts`) that's meant to be replaced by real
  codegen output once a live project exists.
- **CI pipeline**: not yet configured (no `.github/workflows`). docs/TEST_PLAN.md defines the gate
  (`typecheck && lint && test`) that should run in CI; wiring it up is unassigned.
- **Hosting**: not decided. Vercel is the natural fit for Next.js App Router; Supabase hosts the
  backend regardless of where the frontends deploy. No infrastructure has been provisioned.

## Data model

- **One organization per user profile** (`profiles.organization_id`, a single column, not a
  membership join table). MASTER_PROJECT_INSTRUCTIONS' "FINAL PRODUCT PRINCIPLE" mentions
  "multiple subscriber companies" as a future scalability target, but also says "keep it simple
  enough for a small janitorial subcontractor to use immediately." A join table for multi-org
  membership is a straightforward additive migration later; building it now, with zero current
  users needing it, would be exactly the premature abstraction the brief warns against elsewhere.
  Revisit if/when a real customer needs one login across two organizations.
- **Invite-only authentication, no public signup**: implied by this being an internal B2B
  operations tool (owners/managers/contractors of one janitorial company), not stated explicitly.
  `supabase/config.toml` sets `enable_signup = false` and the `handle_new_user` trigger requires
  `organization_id` in signup metadata. If client-portal self-signup is wanted later (Phase 6),
  it's a new, separate flow — not a relaxation of this one.

## Design

- **Color palette** (deep teal primary, amber accent) is an original choice made for this build,
  not supplied by the business. It satisfies the stated constraints (WCAG AA, 60/30/10, not
  generic-SaaS-blue) but has not been validated against any existing WOW Janitorial brand
  materials, logo, or ownership preference — check before this becomes customer-facing.
- **No app icon or splash screen assets exist** in `apps/mobile`. Per this session's standing
  instruction against shipping placeholder images, none were fabricated; `app.json` omits those
  keys and Expo will use its own default during development. Real branded assets are required
  before Phase 6 ("App Store / Play Store hardening").

## Business data

`business-data/` (per PROJECT_STRUCTURE.md) contains only placeholder READMEs mapped to
BUSINESS_DATA_DICTIONARY.md's field lists — no real contractor, client, community, location,
schedule, supply or pricing data has been imported yet. Phase 1 is where that import work (and its
required "analyze, normalize, deduplicate, identify missing fields" pass) happens.

## Routing / mapping

Mapbox is named as the assumed first `MapProvider` implementation per MASTER_PROJECT_INSTRUCTIONS
("Initial provider may use Mapbox"), not yet implemented (Phase 2). No Mapbox account/token has
been provisioned.
