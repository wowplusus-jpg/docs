/** 4px base unit spacing scale, shared by Tailwind (web) and NativeWind (mobile). */
export const spacing = {
  0: 0,
  1: 4,
  2: 8,
  3: 12,
  4: 16,
  5: 20,
  6: 24,
  8: 32,
  10: 40,
  12: 48,
  16: 64,
  20: 80,
} as const;

export const radii = {
  none: 0,
  sm: 4,
  md: 8,
  lg: 12,
  xl: 16,
  full: 9999,
} as const;

/**
 * WOW Mobile "large touch controls" requirement: minimum interactive target
 * per WCAG 2.2 SC 2.5.8 (Target Size Minimum) is 24x24px; field-app primary
 * actions use 48px to stay comfortable with gloves/one-handed use.
 */
export const touchTarget = {
  minimum: 24,
  comfortable: 48,
} as const;
