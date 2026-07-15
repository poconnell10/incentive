# POC architecture

## Product boundary

The platform is one Incentives product with a shared lifecycle:

```text
Draft -> Validate -> Simulate -> Review -> Approve -> Activate -> Explain
```

Restaurant and Front Desk are separate calculation domains. They share the plan
contract, versioning, simulation interface, result shape, permissions, and audit
history. They do not share KPI definitions or domain formulas.

## Trust invariant

Simulation and live payout must call the same versioned domain calculator. A UI,
email, report, or worker may not reproduce or approximate payout math.

Every run records:

- immutable plan version;
- calculation engine version;
- input snapshot and source timestamps;
- employee-level result;
- explanation and warnings;
- time and identity of the requester.

## Runtime shape

```text
Next.js web -> NestJS API -> PostgreSQL
                    |
                    +-> Redis queue -> worker
                                         |
                      +------------------+-------------------+
                      |                                      |
              Restaurant calculator                Front Desk calculator
```

The API is a modular monolith. Do not split it into microservices during the POC.
The calculation packages remain framework- and database-independent.

## Persistence

PostgreSQL is the source of truth. Drizzle handles routine typed access and schema
migrations. Explicit parameterized SQL is expected for bulk KPI loads,
aggregation, reconciliation, and bulk payout writes.

Published plan versions are immutable. A change creates a new version with its
own effective date. Historical simulations and payouts always reference the exact
version used.

## Money policy

All stored and calculated currency amounts use integer minor units. Rates use
integer basis points. Rounding is deterministic half-up unless a documented domain
rule requires otherwise.

## Domain scope

### Restaurant POC

- Revenue per Check and Revenue per Guest
- individual tiered percentage reward
- weekly and monthly cadence
- employee-level explanation

Team pools are the next component after the individual vertical slice.

### Front Desk POC

- incremental revenue
- final-tier or progressive-band percentage reward
- optional maximum payout
- employee-level explanation

Kickers, minor KPIs, Champion, property Super Tier, multipliers, and holds are
deferred until the core vertical slice reconciles against legacy examples.
