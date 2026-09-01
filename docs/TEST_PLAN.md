# Test Plan

## What actually has automated tests today (Phase 0)

Pure, framework-agnostic logic — the only thing that exists yet worth unit-testing:

- `packages/utils` (`vitest`): code formatting/validation (`codes.test.ts`), duration math
  (`duration.test.ts`), currency/cents conversion (`currency.test.ts`), the exhaustiveness helper
  (`assert.test.ts`).
- `packages/auth` (`vitest`): role→capability mapping and the `requireRole`/`requireCapability`
  guards (`rbac.test.ts`).

Run with `pnpm test` (Turborepo fans out to every package's `test` script; packages without one
are skipped, not failed).

Everything else in Phase 0 (`@wow/types`, `@wow/database`, `@wow/design-system`,
`@wow/config`, the Next.js/Expo app shells) is either pure type declarations (nothing to unit
test — correctness is enforced by `typecheck`) or thin framework wiring (Supabase client
construction, layout/middleware) better covered by the integration/E2E layers below once there's
a running backend and real screens to exercise. Claiming unit-test coverage over glue code with no
branches would be theater, not verification.

## Layers, and when each comes online

| Layer | Tooling | Status |
|---|---|---|
| Unit — pure functions | Vitest | Live (`@wow/utils`, `@wow/auth`) |
| Type safety | `tsc --noEmit` per package (`pnpm typecheck`) | Live, all packages |
| Lint | ESLint (`next/core-web-vitals` for web, `expo` config for mobile, plain for packages) | Live |
| RLS / database policy tests | `pgTAP` against a local `supabase start` instance | Phase 1, once org-isolation policies exist beyond the Phase 0 baseline |
| API/integration | Vitest + a local Supabase instance, exercising `@wow/api` functions against real RLS | Phase 1 |
| Web E2E | Playwright | Phase 2+, once there are real authenticated workflows (scheduling, service visits) worth walking end-to-end |
| Mobile E2E | Maestro (preferred for Expo) or Detox | Phase 2, alongside the offline clock-in/task flow |
| Business-logic correctness | Vitest, table-driven — every `CompensationMethod` and `BillingMethod` gets fixture-based tests proving the calculation matches the documented rule, including edge cases (zero-duration visit, single contractor, unequal weights) | Phase 5 |

## Non-negotiables carried from BUSINESS_RULES into test design

- Any test asserting compensation/billing behavior must assert that the underlying clock/visit
  data is **unchanged** after the calculation runs (BUSINESS_RULES §4: "Never alter clock records
  to make compensation fit").
- RLS tests must include a negative case per policy: a user from Organization A must get zero rows
  (not an error, not another org's rows) querying Organization B's data.
- Offline-sync tests (Phase 2) must include a replay case: submitting the same
  `clientMutationId` twice must not create a duplicate row.

## CI gate (once CI is wired up — tracked in TASKS.md)

`pnpm typecheck && pnpm lint && pnpm test` must pass before merge. `pnpm build` (web) must succeed
before deploy.
