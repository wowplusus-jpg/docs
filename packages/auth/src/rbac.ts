import { ROLE_CAPABILITIES, type Capability, type UserRole } from '@wow/types';
import { ForbiddenError } from './errors';
import type { CurrentProfile } from './session';

export function hasCapability(role: UserRole, capability: Capability): boolean {
  return ROLE_CAPABILITIES[role][capability];
}

/**
 * Throws ForbiddenError unless the profile's role is one of `allowed`.
 * This is a defense-in-depth check for server actions / route handlers —
 * it is NOT a substitute for RLS, which remains the authoritative
 * enforcement point (a bug here must never be the only thing standing
 * between a contractor and another organization's data).
 */
export function requireRole(profile: CurrentProfile, allowed: readonly UserRole[]): void {
  if (!allowed.includes(profile.role)) {
    throw new ForbiddenError(
      `Role '${profile.role}' is not permitted; requires one of: ${allowed.join(', ')}.`,
    );
  }
}

export function requireCapability(profile: CurrentProfile, capability: Capability): void {
  if (!hasCapability(profile.role, capability)) {
    throw new ForbiddenError(`Role '${profile.role}' lacks capability '${capability}'.`);
  }
}
