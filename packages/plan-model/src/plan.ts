import { z } from 'zod';

export const businessAreaSchema = z.enum(['RESTAURANT', 'FRONT_DESK']);
export type BusinessArea = z.infer<typeof businessAreaSchema>;

export const planStatusSchema = z.enum([
  'DRAFT',
  'IN_REVIEW',
  'SCHEDULED',
  'ACTIVE',
  'COMPLETED',
  'ARCHIVED',
]);

export const objectiveSchema = z.enum([
  'INCREASE_REVENUE_PER_CHECK',
  'INCREASE_REVENUE_PER_GUEST',
  'REWARD_INDIVIDUAL_PERFORMANCE',
  'CREATE_TEAM_INCENTIVE',
  'REWARD_INCREMENTAL_REVENUE',
  'REWARD_PRODUCTS_OR_UPGRADES',
  'PAY_TIERED_COMMISSION',
  'ADD_PERFORMANCE_BONUS',
]);

export const audienceSchema = z
  .object({
    locationIds: z.array(z.string().uuid()).min(1),
    teamIds: z.array(z.string().uuid()).default([]),
    participantIds: z.array(z.string().uuid()).default([]),
  })
  .strict();

export const measurementSchema = z.discriminatedUnion('kind', [
  z.object({ kind: z.literal('REVENUE_PER_CHECK') }),
  z.object({ kind: z.literal('REVENUE_PER_GUEST') }),
  z.object({ kind: z.literal('INCREMENTAL_REVENUE') }),
  z.object({
    kind: z.literal('PRODUCT_REVENUE'),
    productIds: z.array(z.string()).min(1),
  }),
  z.object({
    kind: z.literal('CONFIGURED_KPI'),
    code: z.string().min(1),
  }),
]);

export const tierSchema = z
  .object({
    thresholdCents: z.number().int().nonnegative(),
    rateBasisPoints: z.number().int().positive().max(100_000),
  })
  .strict();

export const rewardSchema = z
  .object({
    kind: z.literal('TIERED_PERCENTAGE'),
    calculationMethod: z.enum(['FINAL_TIER', 'PROGRESSIVE_BANDS']),
    tiers: z.array(tierSchema).min(1).max(10),
    maximumPayoutCents: z.number().int().positive().optional(),
  })
  .strict()
  .superRefine((reward, context) => {
    for (let index = 1; index < reward.tiers.length; index += 1) {
      const previous = reward.tiers[index - 1];
      const current = reward.tiers[index];
      if (
        previous &&
        current &&
        current.thresholdCents <= previous.thresholdCents
      ) {
        context.addIssue({
          code: 'custom',
          message: 'Tier thresholds must be strictly increasing.',
          path: ['tiers', index, 'thresholdCents'],
        });
      }
    }
  });

export const scheduleSchema = z
  .object({
    startsOn: z.iso.date(),
    endsOn: z.iso.date().optional(),
    cadence: z.enum(['WEEKLY', 'MONTHLY']),
    timeZone: z.string().min(1),
  })
  .strict()
  .superRefine((schedule, context) => {
    if (schedule.endsOn && schedule.endsOn < schedule.startsOn) {
      context.addIssue({
        code: 'custom',
        message: 'End date must be on or after the start date.',
        path: ['endsOn'],
      });
    }
  });

export const incentivePlanSchema = z
  .object({
    id: z.string().uuid(),
    organizationId: z.string().uuid(),
    name: z.string().trim().min(1).max(120),
    businessArea: businessAreaSchema,
    objective: objectiveSchema,
    status: planStatusSchema,
    version: z.number().int().positive(),
    audience: audienceSchema,
    measurement: measurementSchema,
    reward: rewardSchema,
    schedule: scheduleSchema,
  })
  .strict()
  .superRefine((plan, context) => {
    const restaurantMeasurements = new Set([
      'REVENUE_PER_CHECK',
      'REVENUE_PER_GUEST',
    ]);
    if (
      plan.businessArea === 'RESTAURANT' &&
      !restaurantMeasurements.has(plan.measurement.kind)
    ) {
      context.addIssue({
        code: 'custom',
        message: 'This KPI is not available for Restaurant plans.',
        path: ['measurement'],
      });
    }
    if (
      plan.businessArea === 'FRONT_DESK' &&
      restaurantMeasurements.has(plan.measurement.kind)
    ) {
      context.addIssue({
        code: 'custom',
        message: 'This KPI is not available for Front Desk plans.',
        path: ['measurement'],
      });
    }
  });

export type IncentivePlan = z.infer<typeof incentivePlanSchema>;
export type Measurement = z.infer<typeof measurementSchema>;
export type Reward = z.infer<typeof rewardSchema>;
