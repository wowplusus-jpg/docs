import { describe, expect, it } from 'vitest';
import { formatCents, dollarsToCents } from './currency';

describe('currency', () => {
  it('formats cents as USD', () => {
    expect(formatCents(10000)).toBe('$100.00');
  });

  it('converts dollars to cents without float drift', () => {
    expect(dollarsToCents(19.99)).toBe(1999);
  });
});
