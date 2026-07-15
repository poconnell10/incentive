# Customer-first scope

## Journey

1. Choose Restaurant or Front Desk.
2. Choose a business objective.
3. Select a recommended template.
4. Choose locations and participants.
5. Configure the KPI, thresholds, rewards, and dates.
6. Validate data readiness and configuration.
7. Simulate with historical or sample data.
8. Review cost, employee results, and plain-language explanations.
9. Approve and activate an immutable plan version.

## Initial objective catalog

### Restaurant

- Increase revenue per check
- Increase revenue per guest
- Reward individual performance
- Start from an existing plan

Team incentives remain visible as planned capability until the team-pool vertical
slice is implemented and no longer depends on hidden environment flags.

### Front Desk

- Reward incremental revenue
- Pay a tiered commission
- Start from an existing plan

Product or upgrade incentives and performance bonuses are catalog entries for the
next components. They must not appear as activatable templates until their
calculators and data-readiness checks exist.

## Activation blockers

- KPI unavailable or stale for a selected location
- missing participants
- overlapping plan for the same KPI and period
- invalid or ambiguous tiers
- unsupported domain and KPI combination
- simulation has not completed against the current plan version
- unresolved calculation or data warnings marked as blocking

The UI must distinguish a legitimate zero payout from missing or incomplete data.
