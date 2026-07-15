import { describe, expect, it } from 'vitest';
import { calculateFrontDeskIncentive } from './calculate-front-desk-incentive.js';

describe('calculateFrontDeskIncentive', () => {
  const tiers = [
    { thresholdCents: 0n, rateBasisPoints: 500 },
    { thresholdCents: 100_000n, rateBasisPoints: 800 },
    { thresholdCents: 500_000n, rateBasisPoints: 1_200 },
  ];

  it('matches the audited final-tier example', () => {
    const result = calculateFrontDeskIncentive({
      commissionableRevenueCents: 300_000n,
      tiers,
      calculationMethod: 'FINAL_TIER',
    });

    expect(result.payoutCents).toBe(24_000n);
  });

  it('applies progressive bands independently', () => {
    const result = calculateFrontDeskIncentive({
      commissionableRevenueCents: 300_000n,
      tiers,
      calculationMethod: 'PROGRESSIVE_BANDS',
    });

    expect(result.payoutCents).toBe(21_000n);
  });
});
