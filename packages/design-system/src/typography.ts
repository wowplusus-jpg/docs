/**
 * Type scale — 1.25 (major third) ratio, capped at a 6-step hierarchy so
 * mobile screens (WOW Mobile "minimal taps, high contrast" UX) never need
 * more than display/heading/subhead/body/caption.
 */
export const fontFamily = {
  sans: ['Inter', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'sans-serif'],
} as const;

export const typeScale = {
  display: { fontSize: 36, lineHeight: 44, fontWeight: '700' },
  h1: { fontSize: 28, lineHeight: 36, fontWeight: '700' },
  h2: { fontSize: 22, lineHeight: 30, fontWeight: '600' },
  subhead: { fontSize: 18, lineHeight: 26, fontWeight: '600' },
  body: { fontSize: 16, lineHeight: 24, fontWeight: '400' },
  caption: { fontSize: 13, lineHeight: 18, fontWeight: '400' },
} as const;

export type TypeScaleToken = keyof typeof typeScale;
