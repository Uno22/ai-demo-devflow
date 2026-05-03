# Architecture

Monorepo structure:

- apps/web: Next.js frontend
- apps/api: NestJS backend
- packages/shared: shared types and schemas
- packages/ui: shared UI components
- packages/config: shared config
- mcp: custom MCP servers

Backend:

- NestJS modular architecture
- Prisma ORM
- PostgreSQL
- Redis + BullMQ
- JWT auth
- RBAC authorization

Frontend:

- Next.js App Router
- TypeScript
- Tailwind
- shadcn/ui
- Server components by default

Quality:

- Unit tests
- E2E tests
- Typecheck
- Lint
- Docker Compose
