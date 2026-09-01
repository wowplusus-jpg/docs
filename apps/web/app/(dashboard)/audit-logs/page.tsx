import type { Metadata } from 'next';
import { getCurrentProfile } from '@wow/auth';
import { createClient } from '@/lib/supabase/server';

export const metadata: Metadata = { title: 'Audit Logs' };

export default async function AuditLogsPage(): Promise<React.ReactElement> {
  const supabase = await createClient();
  const profile = await getCurrentProfile(supabase);

  if (profile.role !== 'manager' && profile.role !== 'owner') {
    return (
      <div className="mx-auto max-w-3xl">
        <div
          role="alert"
          className="rounded-lg border border-warning-600/30 bg-warning-600/5 p-6 text-sm text-neutral-700"
        >
          You don&apos;t have permission to view audit logs. This area is restricted to Owners and
          Managers.
        </div>
      </div>
    );
  }

  const { data: entries, error } = await supabase
    .from('audit_logs')
    .select('id, action, entity_table, entity_id, reason, created_at')
    .order('created_at', { ascending: false })
    .limit(50);

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-neutral-900">Audit Logs</h1>
        <p className="mt-1 text-sm text-neutral-600">
          Append-only record of clock adjustments, corrections, billing/compensation changes and
          credential views. See docs/SECURITY.md.
        </p>
      </div>

      {error && (
        <p role="alert" className="text-sm font-medium text-danger-600">
          Could not load audit logs: {error.message}
        </p>
      )}

      {!error && (!entries || entries.length === 0) && (
        <div className="rounded-lg border border-dashed border-neutral-300 bg-white p-8 text-center text-sm text-neutral-500">
          No audit entries yet. Entries appear here once operational data (Phase 1+) starts
          generating changes worth auditing.
        </div>
      )}

      {entries && entries.length > 0 && (
        <div className="overflow-hidden rounded-lg border border-neutral-200 bg-white">
          <table className="w-full text-left text-sm">
            <thead className="bg-neutral-50 text-xs font-semibold uppercase tracking-wide text-neutral-500">
              <tr>
                <th scope="col" className="px-4 py-3">
                  When
                </th>
                <th scope="col" className="px-4 py-3">
                  Action
                </th>
                <th scope="col" className="px-4 py-3">
                  Entity
                </th>
                <th scope="col" className="px-4 py-3">
                  Reason
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-100">
              {entries.map((entry) => (
                <tr key={entry.id}>
                  <td className="px-4 py-3 text-neutral-600">
                    {new Date(entry.created_at).toLocaleString()}
                  </td>
                  <td className="px-4 py-3 font-medium text-neutral-900">{entry.action}</td>
                  <td className="px-4 py-3 text-neutral-600">{entry.entity_table}</td>
                  <td className="px-4 py-3 text-neutral-600">{entry.reason ?? '—'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
