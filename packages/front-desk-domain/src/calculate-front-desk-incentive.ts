import {
  capCents,
  formatCents,
  percentageOfCents,
  selectTier,
  type CalculationResult,
  type Tier,
} from '@incentive/calculation-core';

export type FrontDeskCalculationInput = {
  commissionableRevenueCents: bigint;
  tiers: readonly Tier[];
  calculationMethod: 'FINAL_TIER' | 'PROGRESSIVE_BANDS';
  maximumPayoutCents?: bigint;
};

function calculateProgressiveBands(
  revenueCents: bigint,
  tiers: readonly Tier[],
): bigint {
  const sorted = [...tiers].sort((left, right) =>
    left.thresholdCents < right.thresholdCents ? -1 : 1,
  );

  return sorted.reduce((payout, tier, index) => {
    if (revenueCents <= tier.thresholdCents) return payout;
    const nextTier = sorted[index + 1];
    const upperBound = nextTier
      ? nextTier.thresholdCents < revenueCents
        ? nextTier.thresholdCents
        : revenueCents
      : revenueCents;
    const amountInBand = upperBound - tier.thresholdCents;
    return payout + percentageOfCents(amountInBand, tier.rateBasisPoints);
  }, 0n);
}

export function calculateFrontDeskIncentive(
  input: FrontDeskCalculationInput,
): CalculationResult {
  const tier = selectTier(input.commissionableRevenueCents, input.tiers);
  if (!tier) {
    return {
      payoutCents: 0n,
      explanation: [{ label: 'Result', value: 'No qualifying reward level' }],
      warnings: [],
      engineVersion: 'front-desk-v1',
    };
  }

  const uncappedPayout =
    input.calculationMethod === 'FINAL_TIER'
      ? percentageOfCents(
          input.commissionableRevenueCents,
          tier.rateBasisPoints,
        )
      : calculateProgressiveBands(
          input.commissionableRevenueCents,
          input.tiers,
        );
  const payoutCents = capCents(uncappedPayout, input.maximumPayoutCents);

  return {
    payoutCents,
    explanation: [
      {
        label: 'Commissionable revenue',
        value: formatCents(input.commissionableRevenueCents),
      },
      {
        label: 'Calculation method',
        value:
          input.calculationMethod === 'FINAL_TIER'
            ? 'Final level achieved'
            : 'Progressive levels',
      },
      { label: 'Qualifying rate', value: `${tier.rateBasisPoints / 100}%` },
      { label: 'Final payout', value: formatCents(payoutCents) },
    ],
    warnings:
      payoutCents < uncappedPayout ? ['Maximum payout was applied.'] : [],
    engineVersion: 'front-desk-v1',
  };
}
