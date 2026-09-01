import { z } from 'zod';

/**
 * Server-only environment. NEVER import this module from client bundle code
 * (apps/web/app/**\/page.tsx client components, apps/mobile screens). Import
 * only from Next.js route handlers, server actions, or Supabase edge
 * functions. See docs/SECURITY.md — "Never expose privileged backend keys
 * in web/mobile client code."
 */
export const serverEnvSchema = z.object({
  SUPABASE_SERVICE_ROLE_KEY: z.string().min(1),
  SUPABASE_DB_URL: z.string().url().optional(),
  SUPABASE_JWT_SECRET: z.string().min(1).optional(),
  MAPBOX_ACCESS_TOKEN: z.string().min(1).optional(),
  SENTRY_DSN: z.string().url().optional(),
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),
});

export type ServerEnv = z.infer<typeof serverEnvSchema>;

/** Web client-safe environment (NEXT_PUBLIC_* only). */
export const webClientEnvSchema = z.object({
  NEXT_PUBLIC_SUPABASE_URL: z.string().url(),
  NEXT_PUBLIC_SUPABASE_ANON_KEY: z.string().min(1),
  NEXT_PUBLIC_MAPBOX_ACCESS_TOKEN: z.string().min(1).optional(),
  NEXT_PUBLIC_APP_URL: z.string().url().default('http://localhost:3000'),
});

export type WebClientEnv = z.infer<typeof webClientEnvSchema>;

/** Mobile client-safe environment (EXPO_PUBLIC_* only). */
export const mobileClientEnvSchema = z.object({
  EXPO_PUBLIC_SUPABASE_URL: z.string().url(),
  EXPO_PUBLIC_SUPABASE_ANON_KEY: z.string().min(1),
  EXPO_PUBLIC_MAPBOX_ACCESS_TOKEN: z.string().min(1).optional(),
});

export type MobileClientEnv = z.infer<typeof mobileClientEnvSchema>;

function parseOrThrow<TSchema extends z.ZodTypeAny>(
  schema: TSchema,
  source: Record<string, string | undefined>,
  label: string,
): z.infer<TSchema> {
  const result = schema.safeParse(source);
  if (!result.success) {
    const issues = result.error.issues
      .map((issue) => `  - ${issue.path.join('.')}: ${issue.message}`)
      .join('\n');
    throw new Error(`Invalid ${label} environment configuration:\n${issues}`);
  }
  return result.data;
}

// Deliberately typed as a partial string-keyed record, not `NodeJS.ProcessEnv` —
// every call site builds an explicit object of just the keys it needs (so
// bundlers that only inline individual `process.env.X` references, like
// Next.js's client build, can statically replace each one) rather than
// passing the whole `process.env`.
type EnvSource = Record<string, string | undefined>;

export function loadServerEnv(source: EnvSource = process.env): ServerEnv {
  return parseOrThrow(serverEnvSchema, source, 'server');
}

export function loadWebClientEnv(source: EnvSource): WebClientEnv {
  return parseOrThrow(webClientEnvSchema, source, 'web client');
}

export function loadMobileClientEnv(source: EnvSource): MobileClientEnv {
  return parseOrThrow(mobileClientEnvSchema, source, 'mobile client');
}
