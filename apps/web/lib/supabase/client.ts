'use client';

import { createBrowserClient } from '@supabase/ssr';
import type { Database } from '@wow/database';
import { loadWebClientEnv } from '@wow/config';

/**
 * Browser Supabase client — safe to use in Client Components. Session is
 * persisted via cookies (shared with the server client below) so server
 * components render the correct auth state on first paint.
 */
export function createClient() {
  // Each NEXT_PUBLIC_* reference must appear literally (not via a spread of
  // the whole `process.env`) so Next.js's compiler can inline it into the
  // client bundle at build time.
  const env = loadWebClientEnv({
    NEXT_PUBLIC_SUPABASE_URL: process.env.NEXT_PUBLIC_SUPABASE_URL,
    NEXT_PUBLIC_SUPABASE_ANON_KEY: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
    NEXT_PUBLIC_MAPBOX_ACCESS_TOKEN: process.env.NEXT_PUBLIC_MAPBOX_ACCESS_TOKEN,
    NEXT_PUBLIC_APP_URL: process.env.NEXT_PUBLIC_APP_URL,
  });
  return createBrowserClient<Database>(
    env.NEXT_PUBLIC_SUPABASE_URL,
    env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
  );
}
