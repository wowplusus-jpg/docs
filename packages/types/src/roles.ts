/**
 * Application roles (MASTER_PROJECT_INSTRUCTIONS "USER ROLES").
 * A contractor entity and a user-account login are separate concepts —
 * this enum describes the *account*, not the *contractor record*.
 */
export const USER_ROLES = [
  'owner', // Owner / Super Admin
  'manager', // Manager / Supervisor
  'contractor', // Contractor / Cleaner (field app)
  'client_portal', // Future: Client Portal User (Phase 6)
] as const;

export type UserRole = (typeof USER_ROLES)[number];

/**
 * Coarse capability flags checked by @wow/auth's requireRole/requireCapability
 * helpers. Contractors must not see financial data unless explicitly granted
 * (BUSINESS_RULES + MASTER_PROJECT_INSTRUCTIONS "USER ROLES").
 */
export const ROLE_CAPABILITIES = {
  owner: {
    viewFinancials: true,
    manageBilling: true,
    manageCompensation: true,
    manageOrganization: true,
    viewCredentials: true,
    manageSchedule: true,
    manageContractors: true,
  },
  manager: {
    viewFinancials: true,
    manageBilling: true,
    manageCompensation: true,
    manageOrganization: false,
    viewCredentials: true,
    manageSchedule: true,
    manageContractors: true,
  },
  contractor: {
    viewFinancials: false,
    manageBilling: false,
    manageCompensation: false,
    manageOrganization: false,
    viewCredentials: true, // scoped to assigned locations only — enforced in RLS
    manageSchedule: false,
    manageContractors: false,
  },
  client_portal: {
    viewFinancials: false,
    manageBilling: false,
    manageCompensation: false,
    manageOrganization: false,
    viewCredentials: false,
    manageSchedule: false,
    manageContractors: false,
  },
} as const satisfies Record<UserRole, Record<string, boolean>>;

export type Capability = keyof (typeof ROLE_CAPABILITIES)['owner'];
