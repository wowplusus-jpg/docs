/** MASTER_PROJECT_INSTRUCTIONS "TASKS" recurrence frequencies. */
export const TASK_FREQUENCIES = [
  'every_visit',
  'daily',
  'selected_weekdays',
  'weekly',
  'biweekly',
  'monthly',
  'specific_week_of_month',
  'on_request',
  'custom_recurrence',
] as const;

export type TaskFrequency = (typeof TASK_FREQUENCIES)[number];

/** MASTER_PROJECT_INSTRUCTIONS "SENSITIVE ACCESS CREDENTIALS". */
export const CREDENTIAL_TYPES = [
  'door_code',
  'gate_code',
  'alarm_code',
  'lockbox_combination',
  'fob_instructions',
  'password',
  'other',
] as const;

export type CredentialType = (typeof CREDENTIAL_TYPES)[number];
