/**
 * MASTER_PROJECT_INSTRUCTIONS "CONTRACTOR COMPENSATION" / BUSINESS_RULES §4.
 * Compensation is owner-defined and computed from — but never allowed to
 * rewrite — actual clock data. See docs/COMPENSATION.md.
 */
export const COMPENSATION_METHODS = [
  'individual_actual_hours',
  'equal_split',
  'split_visit_duration',
  'weighted_split',
  'fixed_hours',
  'fixed_dollar_amount',
  'per_service',
  'per_location',
  'percentage',
  'manual_allocation',
] as const;

export type CompensationMethod = (typeof COMPENSATION_METHODS)[number];

/**
 * MASTER_PROJECT_INSTRUCTIONS "COMPENSATION RULE HIERARCHY". Every allocation
 * must record which level of the hierarchy produced the applied rule.
 */
export const COMPENSATION_RULE_SCOPES = [
  'service_visit_override',
  'location',
  'community',
  'client',
  'organization_default',
] as const;

export type CompensationRuleScope = (typeof COMPENSATION_RULE_SCOPES)[number];
