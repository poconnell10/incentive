export type ExplanationLine = {
  label: string;
  value: string;
};

export type CalculationResult = {
  payoutCents: bigint;
  explanation: ExplanationLine[];
  warnings: string[];
  engineVersion: string;
};
