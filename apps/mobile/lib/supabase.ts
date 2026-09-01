import 'react-native-url-polyfill/auto';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { createSupabaseClient, type WowSupabaseClient } from '@wow/database';
import { loadMobileClientEnv } from '@wow/config';

const env = loadMobileClientEnv({
  EXPO_PUBLIC_SUPABASE_URL: process.env.EXPO_PUBLIC_SUPABASE_URL,
  EXPO_PUBLIC_SUPABASE_ANON_KEY: process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY,
  EXPO_PUBLIC_MAPBOX_ACCESS_TOKEN: process.env.EXPO_PUBLIC_MAPBOX_ACCESS_TOKEN,
});

/**
 * Session is persisted to AsyncStorage so a contractor stays signed in
 * across app restarts in the field. This is the SAME backend project as
 * WOW Web (BUSINESS_RULES §8 "Web and mobile use the same backend") — just
 * a different client-side storage adapter for the session token.
 */
export const supabase: WowSupabaseClient = createSupabaseClient(
  env.EXPO_PUBLIC_SUPABASE_URL,
  env.EXPO_PUBLIC_SUPABASE_ANON_KEY,
  {
    auth: {
      storage: AsyncStorage,
      autoRefreshToken: true,
      persistSession: true,
      detectSessionInUrl: false,
    },
  },
);
