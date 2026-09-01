import { describe, expect, it } from 'vitest';
import { assertNever } from './assert';

describe('assertNever', () => {
  it('throws with the unexpected value in the message', () => {
    // @ts-expect-error deliberately passing a non-never value to test the runtime guard
    expect(() => assertNever('unexpected')).toThrow(/unexpected/);
  });
});
