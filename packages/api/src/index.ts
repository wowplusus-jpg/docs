/**
 * @wow/api — typed data-access layer (queries + mutations) shared by
 * apps/web and apps/mobile, so both call the same functions against the
 * same backend instead of hand-rolling Supabase queries per screen
 * (MASTER_PROJECT_INSTRUCTIONS "SOURCE-OF-TRUTH RULE").
 *
 * Intentionally empty in Phase 0 (Foundation). Populated starting Phase 1
 * (Master Data) with modules such as:
 *   organizations/, clients/, communities/, locations/, contractors/,
 *   service-types/, task-templates/, supplies/
 * and, from Phase 2 (Operations) onward:
 *   schedules/, routes/, service-visits/, clock-events/, supplies-usage/
 *
 * See TASKS.md for the phase this package is unblocked by.
 */
export {};
