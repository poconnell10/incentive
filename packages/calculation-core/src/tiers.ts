export type Tier = {
  thresholdCents: bigint;
  rateBasisPoints: number;
};

export function selectTier(
  valueCents: bigint,
  tiers: readonly Tier[],
): Tier | null {
  return (
    [...tiers]
      .sort((left, right) =>
        left.thresholdCents < right.thresholdCents ? -1 : 1,
      )
      .filter((tier) => valueCents >= tier.thresholdCents)
      .at(-1) ?? null
  );
}
