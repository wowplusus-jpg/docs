export default function DashboardLoading(): React.ReactElement {
  return (
    <div role="status" aria-live="polite" className="mx-auto max-w-3xl animate-pulse space-y-4">
      <span className="sr-only">Loading…</span>
      <div className="h-7 w-64 rounded bg-neutral-200" />
      <div className="h-40 rounded-lg bg-neutral-100" />
    </div>
  );
}
