import type { Metadata } from 'next';
import { getCurrentProfile } from '@wow/auth';
import { createClient } from '@/lib/supabase/server';

export const metadata: Metadata = { title: 'Settings' };

export default async function SettingsPage(): Promise<React.ReactElement> {
  const supabase = await createClient();
  const profile = await getCurrentProfile(supabase);

  const { data: organization } = await supabase
    .from('organizations')
    .select('name, slug, status, created_at')
    .eq('id', profile.organizationId)
    .single();

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-neutral-900">Settings</h1>
        <p className="mt-1 text-sm text-neutral-600">
          Organization editing, user management and permissions land in Phase 1. This page shows
          your current configuration read-only.
        </p>
      </div>

      <dl className="divide-y divide-neutral-100 rounded-lg border border-neutral-200 bg-white">
        <div className="grid grid-cols-3 gap-4 px-5 py-4">
          <dt className="text-sm font-medium text-neutral-500">Organization</dt>
          <dd className="col-span-2 text-sm text-neutral-900">{organization?.name ?? '—'}</dd>
        </div>
        <div className="grid grid-cols-3 gap-4 px-5 py-4">
          <dt className="text-sm font-medium text-neutral-500">Slug</dt>
          <dd className="col-span-2 text-sm text-neutral-900">{organization?.slug ?? '—'}</dd>
        </div>
        <div className="grid grid-cols-3 gap-4 px-5 py-4">
          <dt className="text-sm font-medium text-neutral-500">Status</dt>
          <dd className="col-span-2 text-sm capitalize text-neutral-900">
            {organization?.status ?? '—'}
          </dd>
        </div>
        <div className="grid grid-cols-3 gap-4 px-5 py-4">
          <dt className="text-sm font-medium text-neutral-500">Your role</dt>
          <dd className="col-span-2 text-sm capitalize text-neutral-900">
            {profile.role.replace('_', ' ')}
          </dd>
        </div>
      </dl>
    </div>
  );
}
