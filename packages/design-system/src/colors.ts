/**
 * Color system — 60/30/10 rule:
 *   60% neutral (`slate`)   — surfaces, backgrounds, body text
 *   30% primary (`teal`)    — navigation, primary actions, brand presence
 *   10% accent (`amber`)    — highlights, in-progress/attention states
 * Semantic colors (success/warning/danger/info) are used for status only,
 * never as decoration.
 *
 * Rationale: teal reads as clean/clinical without the generic-SaaS-blue
 * default; it is dark enough at the 600/700 steps to carry text-on-white
 * and white-on-fill at AA. Amber gives field-ops screens a distinct
 * "needs attention" signal that never collides with the brand color.
 *
 * Verified contrast (WCAG relative-luminance formula, computed by hand —
 * re-verify with automated tooling, e.g. axe or the Chrome contrast
 * checker, before shipping any new pairing not listed here):
 *   - primary.700 (#0B5647) text on white:        ~8.61:1  (passes AAA normal text)
 *   - white text on primary.600 (#147460) fill:    ~5.68:1  (passes AA normal text)
 *   - neutral.900 (#0F172A) text on white:         ~17.86:1 (passes AAA)
 */
export const colors = {
  primary: {
    50: '#EAF6F2',
    100: '#CFEAE1',
    200: '#A0D5C3',
    300: '#6FBBA4',
    400: '#3FA085',
    500: '#1F8A6E',
    600: '#147460', // default interactive fill — white text passes AA (~5.68:1)
    700: '#0B5647', // default text-on-white brand color (~8.61:1)
    800: '#08453A',
    900: '#052E26',
  },
  accent: {
    50: '#FFF7E6',
    100: '#FFEAB8',
    200: '#FFD983',
    300: '#FFC44D',
    400: '#F5AC1F',
    500: '#D98E0A', // use for icons/borders/large text only — verify before use as small text
    600: '#B87308',
    700: '#8F5806',
  },
  neutral: {
    0: '#FFFFFF',
    50: '#F8FAFC',
    100: '#F1F5F9',
    200: '#E2E8F0',
    300: '#CBD5E1',
    400: '#94A3B8',
    500: '#64748B',
    600: '#475569',
    700: '#334155',
    800: '#1E293B',
    900: '#0F172A', // default body text on white (~17.86:1)
  },
  success: {
    600: '#15803D',
    700: '#166534',
  },
  warning: {
    600: '#B45309',
    700: '#92400E',
  },
  danger: {
    600: '#DC2626',
    700: '#B91C1C',
  },
  info: {
    600: '#2563EB',
    700: '#1D4ED8',
  },
} as const;

export type ColorScale = typeof colors;
