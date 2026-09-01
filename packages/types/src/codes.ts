import type { Branded, Uuid } from './branding';

/**
 * Human-readable business codes. Format is enforced by generateCode() in
 * @wow/utils and by CHECK constraints in supabase/migrations — never
 * reused once assigned (MASTER_PROJECT_INSTRUCTIONS: "Contractor codes
 * must never be reused").
 */
export type ContractorCode = Branded<string, 'ContractorCode'>; // WOW-CTR-0001
export type ClientCode = Branded<string, 'ClientCode'>; // WOW-CLI-0001
export type CommunityCode = Branded<string, 'CommunityCode'>; // WOW-COM-0012
export type LocationCode = Branded<string, 'LocationCode'>; // WOW-LOC-0048
export type ServiceCode = Branded<string, 'ServiceCode'>; // WOW-SVC-0001
export type SupplyCode = Branded<string, 'SupplyCode'>; // WOW-SUP-0001
export type ServiceVisitCode = Branded<string, 'ServiceVisitCode'>; // WOW-SV-20260901-0041
export type RouteCode = Branded<string, 'RouteCode'>; // WOW-RT-20260901-03

export type OrganizationId = Uuid;
export type ClientId = Uuid;
export type CommunityId = Uuid;
export type LocationId = Uuid;
export type ContractorId = Uuid;
export type ServiceTypeId = Uuid;
export type TaskTemplateId = Uuid;
export type SupplyId = Uuid;
export type ScheduleId = Uuid;
export type RouteId = Uuid;
export type ServiceVisitId = Uuid;
export type UserId = Uuid;
