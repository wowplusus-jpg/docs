/**
 * Plain CommonJS mirror of src/colors.ts, src/spacing.ts and
 * src/typography.ts, for the two places that load a Tailwind config with
 * plain Node `require()` and cannot transpile TypeScript at that point:
 * apps/web/tailwind.config.ts (loaded via Tailwind's own config loader) and
 * apps/mobile/tailwind.config.js (loaded by NativeWind/Metro).
 *
 * Application code should import typed tokens from '@wow/design-system'
 * (src/index.ts) instead — this file exists only for Tailwind config
 * loading. If you change a color/spacing/radius value, update BOTH this
 * file and the matching src/*.ts file; see docs/DESIGN_SYSTEM.md.
 */

const colors = {
  primary: {
    50: '#EAF6F2',
    100: '#CFEAE1',
    200: '#A0D5C3',
    300: '#6FBBA4',
    400: '#3FA085',
    500: '#1F8A6E',
    600: '#147460',
    700: '#0B5647',
    800: '#08453A',
    900: '#052E26',
  },
  accent: {
    50: '#FFF7E6',
    100: '#FFEAB8',
    200: '#FFD983',
    300: '#FFC44D',
    400: '#F5AC1F',
    500: '#D98E0A',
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
    900: '#0F172A',
  },
  success: { 600: '#15803D', 700: '#166534' },
  warning: { 600: '#B45309', 700: '#92400E' },
  danger: { 600: '#DC2626', 700: '#B91C1C' },
  info: { 600: '#2563EB', 700: '#1D4ED8' },
};

const spacingPx = { 0: 0, 1: 4, 2: 8, 3: 12, 4: 16, 5: 20, 6: 24, 8: 32, 10: 40, 12: 48, 16: 64, 20: 80 };
const radiiPx = { none: 0, sm: 4, md: 8, lg: 12, xl: 16, full: 9999 };

const wowTailwindPreset = {
  theme: {
    extend: {
      colors,
      spacing: Object.fromEntries(Object.entries(spacingPx).map(([k, v]) => [k, `${v}px`])),
      borderRadius: Object.fromEntries(
        Object.entries(radiiPx).map(([k, v]) => [k, v === 9999 ? '9999px' : `${v}px`]),
      ),
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'sans-serif'],
      },
    },
  },
};

module.exports = { colors, wowTailwindPreset };
