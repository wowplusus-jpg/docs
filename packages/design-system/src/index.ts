export * from './colors';
export * from './typography';
export * from './spacing';

// The Tailwind preset itself is published as a plain-CommonJS sibling file
// (../tailwind-preset.js), not re-exported here — see that file's header
// comment for why: tailwind.config.{ts,js} is loaded outside the app
// bundler, in a context that cannot transpile TypeScript from node_modules.
