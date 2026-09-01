import Link from 'next/link';
import { getCurrentProfile } from '@wow/auth';
import { createClient } from '@/lib/supabase/server';
import { NAV_ITEMS } from './nav-config';
import { signOut } from './actions';

const CURRENT_PHASE = 0;

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}): Promise<React.ReactElement> {
  const supabase = await createClient();
  const profile = await getCurrentProfile(supabase);

  return (
    <div className="flex min-h-screen bg-neutral-50">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <aside
        aria-label="Primary navigation"
        className="hidden w-64 shrink-0 flex-col border-r border-neutral-200 bg-white md:flex"
      >
        <div className="flex h-16 items-center border-b border-neutral-200 px-5">
          <span className="text-sm font-semibold tracking-tight text-primary-700">
            WOW Janitorial Tracking
          </span>
        </div>
        <nav className="flex-1 overflow-y-auto px-3 py-4">
          <ul className="space-y-1">
            {NAV_ITEMS.map((item) => {
              const isLive = item.phase <= CURRENT_PHASE;
              return (
                <li key={item.href}>
                  {isLive ? (
                    <Link
                      href={item.href}
                      className="flex items-center justify-between rounded-md px-3 py-2 text-sm font-medium text-neutral-700 hover:bg-primary-50 hover:text-primary-700"
                    >
                      {item.label}
                    </Link>
                  ) : (
                    <span
                      aria-disabled="true"
                      className="flex cursor-not-allowed items-center justify-between rounded-md px-3 py-2 text-sm font-medium text-neutral-400"
                    >
                      {item.label}
                      <span className="rounded-full bg-neutral-100 px-2 py-0.5 text-[11px] font-semibold text-neutral-500">
                        Phase {item.phase}
                      </span>
                    </span>
                  )}
                </li>
              );
            })}
          </ul>
        </nav>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex h-16 items-center justify-between border-b border-neutral-200 bg-white px-4 md:px-6">
          <p className="text-sm text-neutral-600">
            <span className="font-medium text-neutral-900">{profile.displayName}</span>
            <span className="mx-2 text-neutral-300">·</span>
            <span className="capitalize">{profile.role.replace('_', ' ')}</span>
          </p>
          <form action={signOut}>
            <button
              type="submit"
              className="rounded-md border border-neutral-300 px-3 py-1.5 text-sm font-medium text-neutral-700 hover:bg-neutral-100"
            >
              Sign out
            </button>
          </form>
        </header>

        <main id="main-content" className="flex-1 px-4 py-6 md:px-6">
          {children}
        </main>
      </div>
    </div>
  );
}
