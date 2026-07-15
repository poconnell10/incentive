import { describe, expect, it } from 'vitest';
import { percentageOfCents } from './money.js';

describe('percentageOfCents', () => {
  it('uses deterministic half-up rounding', () => {
    expect(percentageOfCents(10_001n, 500)).toBe(500n);
    expect(percentageOfCents(10_010n, 500)).toBe(501n);
  });
});
