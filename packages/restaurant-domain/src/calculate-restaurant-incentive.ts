import {
  capCents,
  formatCents,
  percentageOfCents,
  selectTier,
  type CalculationResult,
  type Tier,
} from '@incentive/calculation-core';

export type RestaurantCalculationInput = {
  kpi: 'REVENUE_PER_CHECK' | 'REVENUE_PER_GUEST';
  performanceCents: bigint;
  volume: bigint;
  tiers: readonly Tier[];
  maximumPayoutCents?: bigint;
};

export function calculateRestaurantIncentive(
  input: RestaurantCalculationInput,
): CalculationResult {
  const sortedTiers = [...input.tiers].sort((left, right) =>
    left.thresholdCents < right.thresholdCents ? -1 : 1,
  );
  const startingTier = sortedTiers[0];
  const qualifyingTier = selectTier(input.performanceCents, sortedTiers);

  if (!startingTier || !qualifyingTier) {
    return {
      payoutCents: 0n,
      explanation: [{ label: 'Result', value: 'No qualifying reward level' }],
      warnings: [],
      engineVersion: 'restaurant-v1',
    };
  }

  const performanceAboveStart =
    input.performanceCents - startingTier.thresholdCents;
  const commissionableCents = performanceAboveStart * input.volume;
  const uncappedPayout = percentageOfCents(
    commissionableCents,
    qualifyingTier.rateBasisPoints,
  );
  const payoutCents = capCents(uncappedPayout, input.maximumPayoutCents);

  return {
    payoutCents,
    explanation: [
      { label: 'KPI', value: input.kpi },
      { label: 'Performance', value: formatCents(input.performanceCents) },
      {
        label: 'Starting threshold',
        value: formatCents(startingTier.thresholdCents),
      },
      { label: 'Qualifying volume', value: input.volume.toString() },
      {
        label: 'Reward rate',
        value: `${qualifyingTier.rateBasisPoints / 100}%`,
      },
      { label: 'Final payout', value: formatCents(payoutCents) },
    ],
    warnings:
      payoutCents < uncappedPayout ? ['Maximum payout was applied.'] : [],
    engineVersion: 'restaurant-v1',
  };
}
