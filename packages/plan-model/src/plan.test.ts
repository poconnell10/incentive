import { describe, expect, it } from 'vitest';
import { rewardSchema } from './plan.js';

describe('rewardSchema', () => {
  it('rejects tiers that are not strictly increasing', () => {
    const result = rewardSchema.safeParse({
      kind: 'TIERED_PERCENTAGE',
      calculationMethod: 'FINAL_TIER',
      tiers: [
        { thresholdCents: 1_000, rateBasisPoints: 500 },
        { thresholdCents: 1_000, rateBasisPoints: 800 },
      ],
    });

    expect(result.success).toBe(false);
  });
});
