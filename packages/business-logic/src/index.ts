/**
 * @wow/business-logic — pure domain calculations, deliberately independent
 * of Supabase/React/persistence so they can be unit tested in isolation
 * (docs/TEST_PLAN.md) and never accidentally mutate source data.
 *
 * BUSINESS_RULES §4 / §10 governs everything added here: compensation
 * allocation is *computed from* actual clock data, never allowed to alter
 * it. Functions in this package must be pure: (visit + clock events +
 * compensation rule) -> allocation, with no side effects and no writes.
 *
 * Intentionally empty in Phase 0. Populated starting:
 *  - Phase 2 (Operations): schedule recurrence expansion
 *  - Phase 5 (Financial): compensation allocation (docs/COMPENSATION.md),
 *    billing calculation (docs/COMPENSATION.md "BILLING" section)
 */
export {};
