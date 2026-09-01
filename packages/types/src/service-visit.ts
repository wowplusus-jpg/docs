/**
 * MASTER_PROJECT_INSTRUCTIONS "SERVICE VISIT" statuses.
 */
export const SERVICE_VISIT_STATUSES = [
  'scheduled',
  'en_route',
  'arrived',
  'in_progress',
  'completed',
  'incomplete',
  'skipped',
  'cancelled',
  'needs_review',
] as const;

export type ServiceVisitStatus = (typeof SERVICE_VISIT_STATUSES)[number];

/**
 * BUSINESS_RULES §3: visit duration and contractor labor are different
 * metrics and must never be collapsed into one number.
 */
export interface VisitTimeSummary {
  /** Elapsed duration of the property service visit itself. */
  visitDurationMinutes: number;
  /** Sum of every participating contractor's actual worked minutes. */
  actualContractorLaborMinutes: number;
}
