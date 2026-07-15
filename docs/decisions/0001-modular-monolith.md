# ADR 0001: Begin with a portable modular monolith

Status: Accepted

## Decision

Use a TypeScript monorepo with a Next.js web app, NestJS API, background worker,
PostgreSQL with Drizzle, and database-independent calculation packages. Package
the applications as Docker containers for Railway and ECS Fargate.

## Rationale

The POC needs rapid end-to-end iteration and strong calculation boundaries, not
distributed-service operations. Domain packages provide separation without adding
network boundaries. Docker and PostgreSQL preserve deployment portability.

## Consequences

- Restaurant and Front Desk can evolve independently inside one product.
- Simulation and payout reuse the same calculation packages.
- A service may be extracted later if scale or ownership justifies it.
- The team must actively prevent domain rules from leaking into controllers, UI,
  workers, and SQL projections.
