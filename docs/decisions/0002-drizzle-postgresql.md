# ADR 0002: Use PostgreSQL with Drizzle and explicit SQL

Status: Accepted

## Decision

Use PostgreSQL as the source of truth. Use Drizzle for schemas, migrations, and
routine application access. Use reviewed parameterized SQL for bulk imports,
aggregations, reconciliation, and bulk payout writes.

## Consequences

- The application retains TypeScript safety without hiding SQL behavior.
- Calculation logic remains outside both Drizzle and SQL.
- Published plan versions and calculation snapshots are immutable and auditable.
