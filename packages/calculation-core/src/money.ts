const BASIS_POINT_DIVISOR = 10_000n;

export type Cents = bigint;

export function percentageOfCents(
  amountCents: Cents,
  rateBasisPoints: number,
): Cents {
  const numerator = amountCents * BigInt(rateBasisPoints);
  const roundingOffset = BASIS_POINT_DIVISOR / 2n;
  return (numerator + roundingOffset) / BASIS_POINT_DIVISOR;
}

export function capCents(amountCents: Cents, cap?: Cents): Cents {
  return cap === undefined || amountCents <= cap ? amountCents : cap;
}

export function formatCents(amountCents: Cents): string {
  const absolute = amountCents < 0n ? -amountCents : amountCents;
  const dollars = absolute / 100n;
  const cents = (absolute % 100n).toString().padStart(2, '0');
  return `${amountCents < 0n ? '-' : ''}$${dollars}.${cents}`;
}
