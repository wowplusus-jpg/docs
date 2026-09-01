const { wowTailwindPreset } = require('@wow/design-system/tailwind-preset.js');

/** @type {import('tailwindcss').Config} */
module.exports = {
  presets: [wowTailwindPreset],
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
};
