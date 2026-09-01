import { describe, expect, it } from 'vitest';
import { formatMinutesAsHoursMinutes, minutesBetween } from './duration';

describe('formatMinutesAsHoursMinutes', () => {
  it('formats hours and minutes', () => {
    expect(formatMinutesAsHoursMinutes(135)).toBe('2h 15m');
  });

  it('omits minutes when zero', () => {
    expect(formatMinutesAsHoursMinutes(120)).toBe('2h');
  });

  it('omits hours when zero', () => {
    expect(formatMinutesAsHoursMinutes(45)).toBe('45m');
  });

  it('preserves sign for negative durations', () => {
    expect(formatMinutesAsHoursMinutes(-90)).toBe('-1h 30m');
  });
});

describe('minutesBetween', () => {
  it('computes whole minutes between two timestamps', () => {
    const start = new Date('2026-09-01T20:00:00Z');
    const end = new Date('2026-09-01T22:00:00Z');
    expect(minutesBetween(start, end)).toBe(120);
  });
});
