import { createServerClient, type SetAllCookies } from '@supabase/ssr';
import { cookies } from 'next/headers';
import type { Database } from '@wow/database';
import { loadWebClientEnv } from '@wow/config';

/**
 * Server Supabase client for use in Server Components, Route Handlers and
 * Server Actions. Uses the anon key + the caller's session cookie, so every
 * query is still governed by Row Level Security — this is NOT the
 * service-role client (see @wow/database createServiceRoleClient for that,
 * used only where privileged access is explicitly required).
 */
export async function createClient() {
  const cookieStore = await cookies();
  const env = loadWebClientEnv({
    NEXT_PUBLIC_SUPABASE_URL: process.env.NEXT_PUBLIC_SUPABASE_URL,
    NEXT_PUBLIC_SUPABASE_ANON_KEY: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
    NEXT_PUBLIC_MAPBOX_ACCESS_TOKEN: process.env.NEXT_PUBLIC_MAPBOX_ACCESS_TOKEN,
    NEXT_PUBLIC_APP_URL: process.env.NEXT_PUBLIC_APP_URL,
  });

  return createServerClient<Database>(env.NEXT_PUBLIC_SUPABASE_URL, env.NEXT_PUBLIC_SUPABASE_ANON_KEY, {
    cookies: {
      getAll() {
        return cookieStore.getAll();
      },
      setAll(cookiesToSet: Parameters<SetAllCookies>[0]) {
        try {
          for (const { name, value, options } of cookiesToSet) {
            cookieStore.set(name, value, options);
          }
        } catch {
          // setAll is called from a Server Component where cookie writes are
          // a no-op; middleware.ts is responsible for refreshing the session
          // cookie in that case.
        }
      },
    },
  });
}
