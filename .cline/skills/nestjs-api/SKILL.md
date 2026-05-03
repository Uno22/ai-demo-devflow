---
name: nestjs-api
description: Use when creating or modifying NestJS modules, controllers, services, DTOs, guards, repositories, or backend tests.
---

# NestJS API Skill

Process:

1. Read existing module patterns.
2. Design DTOs.
3. Implement repository/database logic.
4. Implement service.
5. Implement controller.
6. Add guards if needed.
7. Add tests.
8. Run backend validation.

Standards:

- Controller is thin.
- Service owns business logic.
- Repository owns database access.
- DTO validates input.
- Response DTO hides internal fields.
- Use Prisma transactions for multi-step writes.

Final summary:

- Routes changed
- DTOs changed
- Database impact
- Tests added
- Security notes
