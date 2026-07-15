# Incentive Platform POC

A customer-first incentive planning POC for Restaurant and Front Desk customers.
The product has one plan lifecycle and separate domain-specific KPI and calculation
modules.

## Repository layout

- `apps/web` — Next.js customer experience
- `apps/api` — NestJS API and orchestration boundary
- `apps/worker` — asynchronous simulation and payout worker
- `packages/plan-model` — versioned plan contract and validation
- `packages/calculation-core` — shared deterministic calculation primitives
- `packages/restaurant-domain` — Restaurant KPIs and rules
- `packages/front-desk-domain` — Front Desk KPIs and rules
- `packages/database` — PostgreSQL schema and Drizzle access
- `docs` — architecture, scope, decisions, and handoff

## Local setup

Requirements: Node.js 22+, pnpm 11+, and Docker.

```bash
cp .env.example .env
docker compose up -d
pnpm install
pnpm db:generate
pnpm db:migrate
pnpm dev
```

Web: `http://localhost:3000`  
API health: `http://localhost:4000/health`

## Quality checks

```bash
pnpm format:check
pnpm typecheck
pnpm test
pnpm build
```

Read [docs/architecture.md](docs/architecture.md) before adding plan rules. The
simulation and payout paths must call the same domain calculator.
