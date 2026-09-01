/**
 * Formats and validates WOW-style human-readable business codes.
 *
 * IMPORTANT: this module only formats/validates — it is NOT the source of
 * truth for uniqueness or non-reuse. Uniqueness and non-reuse of codes is
 * guaranteed by a Postgres sequence + trigger per entity type (see
 * supabase/migrations), because code assignment must be safe under
 * concurrent inserts from both web and mobile.
 */

const CODE_PATTERN = /^WOW-([A-Z]{2,4})-(\d{4,})$/;
const DATED_CODE_PATTERN = /^WOW-([A-Z]{2,4})-(\d{8})-(\d{2,})$/;

export function formatEntityCode(prefix: string, sequence: number, padLength = 4): string {
  return `WOW-${prefix.toUpperCase()}-${String(sequence).padStart(padLength, '0')}`;
}

export function parseEntityCode(
  code: string,
): { prefix: string; sequence: number } | null {
  const match = CODE_PATTERN.exec(code);
  if (!match || !match[1] || !match[2]) return null;
  return { prefix: match[1], sequence: Number.parseInt(match[2], 10) };
}

export function isValidEntityCode(code: string): boolean {
  return CODE_PATTERN.test(code);
}

/**
 * Dated codes used by Service Visits (WOW-SV-20260901-0041) and Routes
 * (WOW-RT-20260901-03) — sequence resets daily.
 */
export function formatDatedCode(
  prefix: string,
  date: Date,
  sequence: number,
  padLength = 4,
): string {
  const yyyy = date.getUTCFullYear();
  const mm = String(date.getUTCMonth() + 1).padStart(2, '0');
  const dd = String(date.getUTCDate()).padStart(2, '0');
  return `WOW-${prefix.toUpperCase()}-${yyyy}${mm}${dd}-${String(sequence).padStart(padLength, '0')}`;
}

export function isValidDatedCode(code: string): boolean {
  return DATED_CODE_PATTERN.test(code);
}
