import { describe, expect, it } from 'vitest';
import { formatEntityCode, parseEntityCode, isValidEntityCode, formatDatedCode, isValidDatedCode } from './codes';

describe('formatEntityCode', () => {
  it('pads and uppercases', () => {
    expect(formatEntityCode('ctr', 1)).toBe('WOW-CTR-0001');
    expect(formatEntityCode('loc', 48)).toBe('WOW-LOC-0048');
  });

  it('round-trips through parseEntityCode', () => {
    const code = formatEntityCode('com', 12);
    expect(parseEntityCode(code)).toEqual({ prefix: 'COM', sequence: 12 });
  });

  it('rejects malformed codes', () => {
    expect(parseEntityCode('not-a-code')).toBeNull();
    expect(isValidEntityCode('WOW-CTR-1')).toBe(false); // fewer than 4 digits
    expect(isValidEntityCode('WOW-CTR-0001')).toBe(true);
  });
});

describe('formatDatedCode', () => {
  it('formats a UTC-anchored dated code', () => {
    const date = new Date(Date.UTC(2026, 8, 1)); // 2026-09-01
    expect(formatDatedCode('sv', date, 41)).toBe('WOW-SV-20260901-0041');
  });

  it('validates dated codes', () => {
    expect(isValidDatedCode('WOW-RT-20260901-03')).toBe(true);
    expect(isValidDatedCode('WOW-CTR-0001')).toBe(false);
  });
});
