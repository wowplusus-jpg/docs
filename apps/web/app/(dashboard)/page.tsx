import type { Metadata } from 'next';
import { getCurrentProfile } from '@wow/auth';
import { createClient } from '@/lib/supabase/server';

export const metadata: Metadata = { title: 'Dashboard' };

const SETUP_CHECKLIST = [
  { label: 'Add your first Client', phase: 1 },
  { label: 'Add a Community', phase: 1 },
  { label: 'Add a Location', phase: 1 },
  { label: 'Add a Contractor', phase: 1 },
  { label: 'Define Service Types & Task Templates', phase: 1 },
  { label: 'Create your first Schedule', phase: 2 },
] as const;

export default async function DashboardPage(): Promise<React.ReactElement> {
  const supabase = await createClient();
  const profile = await getCurrentProfile(supabase);

  const { data: organization } = await supabase
    .from('organizations')
    .select('name, status')
    .eq('id', profile.organizationId)
    .single();

  return (
    <div className="mx-auto max-w-3xl space-y-8">
      <div>
        <h1 className="text-2xl font-semibold text-neutral-900">
          Welcome back, {profile.displayName.split(' ')[0]}
        </h1>
        <p className="mt-1 text-sm text-neutral-600">
          {organization?.name ?? 'Your organization'} ·{' '}
          <span className="capitalize">{organization?.status ?? 'active'}</span>
        </p>
      </div>

      <section
        aria-labelledby="setup-heading"
        className="rounded-lg border border-neutral-200 bg-white p-6"
      >
        <h2 id="setup-heading" className="text-base font-semibold text-neutral-900">
          Get your operation set up
        </h2>
        <p className="mt-1 text-sm text-neutral-600">
          Master data (clients, communities, locations, contractors, service types and tasks)
          lands in Phase 1. Scheduling and field operations follow in Phase 2.
        </p>
        <ul className="mt-4 divide-y divide-neutral-100">
          {SETUP_CHECKLIST.map((item) => (
            <li key={item.label} className="flex items-center justify-between py-3">
              <span className="text-sm text-neutral-700">{item.label}</span>
              <span className="rounded-full bg-neutral-100 px-2.5 py-1 text-xs font-semibold text-neutral-500">
                Phase {item.phase}
              </span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
