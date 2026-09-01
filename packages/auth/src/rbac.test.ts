import { describe, expect, it } from 'vitest';
import { hasCapability, requireCapability, requireRole } from './rbac';
import { ForbiddenError } from './errors';
import type { CurrentProfile } from './session';

function makeProfile(role: CurrentProfile['role']): CurrentProfile {
  return {
    id: 'user-1',
    organizationId: 'org-1',
    role,
    displayName: 'Test User',
    email: 'test@example.com',
    status: 'active',
  };
}

describe('hasCapability', () => {
  it('grants financial visibility to owner and manager', () => {
    expect(hasCapability('owner', 'viewFinancials')).toBe(true);
    expect(hasCapability('manager', 'viewFinancials')).toBe(true);
  });

  it('denies financial visibility to contractor and client_portal', () => {
    expect(hasCapability('contractor', 'viewFinancials')).toBe(false);
    expect(hasCapability('client_portal', 'viewFinancials')).toBe(false);
  });
});

describe('requireRole', () => {
  it('passes silently when the role is allowed', () => {
    expect(() => requireRole(makeProfile('owner'), ['owner', 'manager'])).not.toThrow();
  });

  it('throws ForbiddenError when the role is not allowed', () => {
    expect(() => requireRole(makeProfile('contractor'), ['owner', 'manager'])).toThrow(
      ForbiddenError,
    );
  });
});

describe('requireCapability', () => {
  it('throws ForbiddenError when the role lacks the capability', () => {
    expect(() => requireCapability(makeProfile('contractor'), 'manageBilling')).toThrow(
      ForbiddenError,
    );
  });

  it('passes silently when the role has the capability', () => {
    expect(() => requireCapability(makeProfile('owner'), 'manageBilling')).not.toThrow();
  });
});
