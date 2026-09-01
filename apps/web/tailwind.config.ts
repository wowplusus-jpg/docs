import type { Config } from 'tailwindcss';
// Plain CommonJS file, not the typed package entry — see
// packages/design-system/tailwind-preset.js for why.
// eslint-disable-next-line @typescript-eslint/no-require-imports
const { wowTailwindPreset } = require('@wow/design-system/tailwind-preset.js');

const config: Config = {
  presets: [wowTailwindPreset as Partial<Config>],
  darkMode: 'class',
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
};

export default config;
