/**
 * MASTER_PROJECT_INSTRUCTIONS "BILLING". Client billing is computed from
 * pricing rules and is intentionally decoupled from contractor
 * headcount/compensation (BUSINESS_RULES §5).
 */
export const BILLING_METHODS = [
  'flat_rate_per_service',
  'hourly_rate',
  'monthly_fixed_rate',
  'per_task_rate',
  'custom',
] as const;

export type BillingMethod = (typeof BILLING_METHODS)[number];
