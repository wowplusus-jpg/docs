import type { WowSupabaseClient } from '@wow/database';
import { UnauthenticatedError } from './errors';

export interface CurrentProfile {
  id: string;
  organizationId: string;
  role: 'owner' | 'manager' | 'contractor' | 'client_portal';
  displayName: string;
  email: string;
  status: 'active' | 'suspended';
}

/**
 * Fetches the profiles row for the currently authenticated user of the given
 * Supabase client. Works identically on web (server component / route
 * handler using a cookie-scoped client) and mobile (session-scoped client),
 * because it's just a normal RLS-governed select — profiles_select_self
 * (supabase/migrations) guarantees a user can always read their own row.
 */
export async function getCurrentProfile(supabase: WowSupabaseClient): Promise<CurrentProfile> {
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    throw new UnauthenticatedError();
  }

  const { data, error } = await supabase
    .from('profiles')
    .select('id, organization_id, role, display_name, email, status')
    .eq('id', user.id)
    .single();

  if (error || !data) {
    throw new UnauthenticatedError('No profile found for the authenticated user.');
  }

  return {
    id: data.id,
    organizationId: data.organization_id,
    role: data.role,
    displayName: data.display_name,
    email: data.email,
    status: data.status,
  };
}
