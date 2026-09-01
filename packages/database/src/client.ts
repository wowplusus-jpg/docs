import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import type { Database } from './database.types';

export type WowSupabaseClient = SupabaseClient<Database>;

/**
 * Generic, platform-agnostic factory. Web and mobile each wrap this with
 * their own auth-storage adapter:
 *  - apps/web uses @supabase/ssr's cookie-based storage (see
 *    apps/web/lib/supabase/*.ts) so sessions survive server components.
 *  - apps/mobile passes an AsyncStorage-backed storage adapter (see
 *    apps/mobile/lib/supabase.ts).
 */
export function createSupabaseClient(
  url: string,
  anonKey: string,
  options?: Parameters<typeof createClient<Database>>[2],
): WowSupabaseClient {
  return createClient<Database>(url, anonKey, options);
}

/**
 * Privileged client using the service-role key. Bypasses Row Level Security
 * entirely — this must ONLY ever be constructed in a server-only context
 * (Next.js route handler / server action, or a Supabase edge function) and
 * NEVER shipped to a browser or mobile bundle.
 *
 * See docs/SECURITY.md — "Never expose privileged backend keys in
 * web/mobile client code."
 */
export function createServiceRoleClient(url: string, serviceRoleKey: string): WowSupabaseClient {
  // Checked via `in` rather than `typeof window` so this package doesn't need
  // the DOM lib (it's a Node/React-Native-first package) just to express
  // "don't run this in a browser."
  if ('window' in globalThis) {
    throw new Error(
      'createServiceRoleClient() must never be called in a browser context. ' +
        'Use createSupabaseClient() with the anon key instead.',
    );
  }
  return createClient<Database>(url, serviceRoleKey, {
    auth: { autoRefreshToken: false, persistSession: false },
  });
}
