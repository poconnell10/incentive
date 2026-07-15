# Engineer handoff

## Suggested ownership

### Engineer A — customer experience and plan orchestration

- `apps/web`
- business-area and objective journeys
- plan draft forms and readiness checklist
- API plan CRUD and version workflow
- Playwright customer-journey tests

### Engineer B — calculation and data foundation

- `packages/calculation-core`
- `packages/restaurant-domain`
- `packages/front-desk-domain`
- `packages/database`
- golden calculation tests and KPI input adapters

### Product/technical lead — contracts and reconciliation

- `packages/plan-model`
- objective and template catalog
- legacy-to-new rule decisions
- anonymized test fixtures and expected payouts
- acceptance criteria and customer-language review

These are ownership lanes, not hard code boundaries. Changes to the plan contract,
money policy, or calculation result require review from both engineering lanes.

## First parallel work packages

1. **Plan creation shell:** persist a draft, choose business area and objective,
   and retrieve the relevant catalog.
2. **Restaurant vertical slice:** RPC input, tier configuration, simulation, and
   explanation using the audited example.
3. **Front Desk vertical slice:** incremental revenue, final-tier/progressive
   comparison, cap, and explanation using the audited example.
4. **Readiness contract:** define ready, warning, and blocked checks before a plan
   can be simulated or activated.

## Definition of done for the first milestone

- A draft plan can be created and versioned in PostgreSQL.
- Restaurant and Front Desk only show their valid KPIs and templates.
- Both audited worked examples pass as automated golden tests.
- The web can request a simulation and render its explanation.
- Repeating the same plan version and input snapshot produces the same result.
- Missing KPI data is shown as unavailable, not as a zero payout.
- CI runs formatting, type checking, tests, and builds.

## Setup note

The initial scaffold was created in an environment without npm registry access.
Run `pnpm install` to create `pnpm-lock.yaml`, then run all quality checks and
commit the lockfile before opening feature branches.
