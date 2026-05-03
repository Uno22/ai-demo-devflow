# Architecture Decisions

## ADR-001: Use Monorepo

Reason:

- Shared types between frontend and backend.
- Easier local development.
- Better consistency across apps.

## ADR-002: Use NestJS for API

Reason:

- Strong structure.
- Good for team scaling.
- Supports guards, modules, decorators, testing.

## ADR-003: Use Prisma + PostgreSQL

Reason:

- Type-safe database access.
- Good migration workflow.
- PostgreSQL is reliable for production systems.

## ADR-004: Use Cline Rules, Skills, Workflows

Reason:

- Standardize AI-assisted development.
- Reduce repeated prompting.
- Improve team consistency.
