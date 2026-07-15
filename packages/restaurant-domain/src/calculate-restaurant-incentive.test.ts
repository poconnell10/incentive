import { describe, expect, it } from 'vitest';
import { calculateRestaurantIncentive } from './calculate-restaurant-incentive.js';

describe('calculateRestaurantIncentive', () => {
  const tiers = [
    { thresholdCents: 1_000n, rateBasisPoints: 500 },
    { thresholdCents: 1_200n, rateBasisPoints: 1_000 },
    { thresholdCents: 1_500n, rateBasisPoints: 1_500 },
  ];

  it('matches the audited RPC example', () => {
    const result = calculateRestaurantIncentive({
      kpi: 'REVENUE_PER_CHECK',
      performanceCents: 1_300n,
      volume: 100n,
      tiers,
    });

    expect(result.payoutCents).toBe(3_000n);
  });

  it('pays zero below the starting threshold', () => {
    const result = calculateRestaurantIncentive({
      kpi: 'REVENUE_PER_CHECK',
      performanceCents: 999n,
      volume: 100n,
      tiers,
    });

    expect(result.payoutCents).toBe(0n);
  });
});
