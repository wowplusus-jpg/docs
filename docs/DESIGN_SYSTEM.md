# Design System

`packages/design-system` — one visual system for WOW Web (premium commercial SaaS: dashboards,
tables, filters, maps, calendar, report builder, bulk-edit workflows) and WOW Mobile (large touch
controls, high contrast, minimal typing, clear status, offline indicators).

## Color — 60/30/10

- **60% neutral** (`neutral` scale, slate-derived) — surfaces, backgrounds, body text.
- **30% primary** (`primary`, a deep teal) — navigation, primary actions, brand presence.
- **10% accent** (`accent`, amber) — highlights and "needs attention" states only, never
  decoration.
- **Semantic** (`success`/`warning`/`danger`/`info`) — status only.

Rationale: teal reads as clean/clinical without defaulting to generic-SaaS blue, and is dark
enough at the 600/700 steps to carry both text-on-white and white-on-fill at WCAG AA. Amber gives
field-ops screens ("GPS exception," "incident reported") a distinct signal that never collides
with the brand color.

### Verified contrast (WCAG 2.2 AA)

Computed by hand from the WCAG relative-luminance formula — re-verify with automated tooling
(axe, the Chrome DevTools contrast checker) before adding a new pairing not listed here:

| Pairing | Ratio | Passes |
|---|---|---|
| `primary.700` (#0B5647) text on white | ~8.61:1 | AAA normal text |
| White text on `primary.600` (#147460) fill | ~5.68:1 | AA normal text |
| `neutral.900` (#0F172A) text on white | ~17.86:1 | AAA |

`accent.500` and darker are intended for icons, borders and large text only until independently
verified for small-text use.

## Typography

Inter, system-ui fallback stack. A capped 6-step scale (display/h1/h2/subhead/body/caption) at a
1.25 (major third) ratio — deliberately shallow so mobile screens never need more hierarchy than
that.

## Spacing & radius

4px base unit spacing scale (0–80px); radius scale none/sm/md/lg/xl/full. Shared verbatim between
Tailwind (web) and NativeWind (mobile) via the preset below.

## Touch targets

WOW Mobile "large touch controls": minimum interactive target 24×24px (WCAG 2.2 SC 2.5.8), 48px
(`touchTarget.comfortable`) for primary field-app actions, sized for gloved/one-handed use.

## How the tokens actually reach both apps

- **Application code** (React components, RN inline styles) imports typed tokens from
  `@wow/design-system` (`src/colors.ts`, `src/spacing.ts`, `src/typography.ts`).
- **Tailwind configs** (`apps/web/tailwind.config.ts`, `apps/mobile/tailwind.config.js`) both
  `require('@wow/design-system/tailwind-preset.js')` — a hand-authored **plain CommonJS** mirror
  of the same values, not the TypeScript entry. This exists because Tailwind's own config loader
  (and NativeWind's Metro plugin) run outside the app bundler and cannot transpile a TypeScript
  package pulled in via a plain Node `require()`. See docs/ARCHITECTURE.md "A genuine cross-runtime
  constraint."
- **When you change a value**: update both `packages/design-system/src/*.ts` (typed, for app
  code) and `packages/design-system/tailwind-preset.js` (plain JS, for both Tailwind configs).
  They are intentionally small and stable; this is a deliberate, documented duplication rather
  than an accidental one.

## What's not built yet

No component library (buttons, inputs, cards as reusable components) exists yet — Phase 0 ships
tokens and a Tailwind preset only. Web screens currently compose Tailwind utility classes directly
(see `apps/web/app/(auth)/login/login-form.tsx` for the current pattern); a shared primitive
component set is worth extracting once enough real screens exist to show the actual repeated
shapes, rather than guessing at an abstraction now (see docs/ASSUMPTIONS.md).
