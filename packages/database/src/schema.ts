import type { IncentivePlan } from '@incentive/plan-model';
import {
  index,
  integer,
  jsonb,
  pgEnum,
  pgTable,
  text,
  timestamp,
  uniqueIndex,
  uuid,
} from 'drizzle-orm/pg-core';

export const businessAreaEnum = pgEnum('business_area', [
  'RESTAURANT',
  'FRONT_DESK',
]);
export const planStatusEnum = pgEnum('plan_status', [
  'DRAFT',
  'IN_REVIEW',
  'SCHEDULED',
  'ACTIVE',
  'COMPLETED',
  'ARCHIVED',
]);
export const runStatusEnum = pgEnum('run_status', [
  'QUEUED',
  'RUNNING',
  'SUCCEEDED',
  'FAILED',
]);

export const organizations = pgTable('organization', {
  id: uuid('id').primaryKey().defaultRandom(),
  name: text('name').notNull(),
  createdAt: timestamp('created_at', { withTimezone: true })
    .notNull()
    .defaultNow(),
});

export const plans = pgTable(
  'plan',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    organizationId: uuid('organization_id')
      .notNull()
      .references(() => organizations.id),
    businessArea: businessAreaEnum('business_area').notNull(),
    name: text('name').notNull(),
    status: planStatusEnum('status').notNull().default('DRAFT'),
    currentVersion: integer('current_version').notNull().default(1),
    createdAt: timestamp('created_at', { withTimezone: true })
      .notNull()
      .defaultNow(),
    updatedAt: timestamp('updated_at', { withTimezone: true })
      .notNull()
      .defaultNow(),
  },
  (table) => [
    index('plan_organization_idx').on(table.organizationId),
    index('plan_business_area_idx').on(
      table.organizationId,
      table.businessArea,
    ),
  ],
);

export const planVersions = pgTable(
  'plan_version',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    planId: uuid('plan_id')
      .notNull()
      .references(() => plans.id),
    version: integer('version').notNull(),
    configuration: jsonb('configuration').$type<IncentivePlan>().notNull(),
    schemaVersion: integer('schema_version').notNull().default(1),
    engineVersion: text('engine_version').notNull(),
    createdBy: uuid('created_by').notNull(),
    createdAt: timestamp('created_at', { withTimezone: true })
      .notNull()
      .defaultNow(),
    publishedAt: timestamp('published_at', { withTimezone: true }),
  },
  (table) => [
    uniqueIndex('plan_version_unique').on(table.planId, table.version),
  ],
);

export const simulationRuns = pgTable(
  'simulation_run',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    organizationId: uuid('organization_id')
      .notNull()
      .references(() => organizations.id),
    planVersionId: uuid('plan_version_id')
      .notNull()
      .references(() => planVersions.id),
    status: runStatusEnum('status').notNull().default('QUEUED'),
    inputSnapshot: jsonb('input_snapshot').notNull(),
    resultSnapshot: jsonb('result_snapshot'),
    requestedBy: uuid('requested_by').notNull(),
    createdAt: timestamp('created_at', { withTimezone: true })
      .notNull()
      .defaultNow(),
    completedAt: timestamp('completed_at', { withTimezone: true }),
  },
  (table) => [index('simulation_plan_version_idx').on(table.planVersionId)],
);

export const payoutRuns = pgTable(
  'payout_run',
  {
    id: uuid('id').primaryKey().defaultRandom(),
    organizationId: uuid('organization_id')
      .notNull()
      .references(() => organizations.id),
    planVersionId: uuid('plan_version_id')
      .notNull()
      .references(() => planVersions.id),
    status: runStatusEnum('status').notNull().default('QUEUED'),
    periodStartsOn: timestamp('period_starts_on', {
      withTimezone: true,
    }).notNull(),
    periodEndsOn: timestamp('period_ends_on', { withTimezone: true }).notNull(),
    inputSnapshot: jsonb('input_snapshot').notNull(),
    resultSnapshot: jsonb('result_snapshot'),
    createdAt: timestamp('created_at', { withTimezone: true })
      .notNull()
      .defaultNow(),
    completedAt: timestamp('completed_at', { withTimezone: true }),
  },
  (table) => [
    index('payout_plan_period_idx').on(
      table.planVersionId,
      table.periodStartsOn,
    ),
  ],
);
