# Backend NestJS Rules

Apply when working in apps/api.

Required for each feature:

- Module
- Controller
- Service
- DTOs
- Repository if database is used
- Unit tests
- E2E tests for critical paths
- Swagger decorators

Conventions:

- Use class-validator for input DTOs.
- Use explicit response DTOs.
- Use NestJS exceptions.
- Use guards for auth and RBAC.
- Use Prisma transactions for multi-step writes.
- Avoid circular dependencies.
- Keep controller thin.
- Keep service testable.
