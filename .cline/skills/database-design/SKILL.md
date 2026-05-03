---
name: database-design
description: Use when designing Prisma schema, migrations, indexes, constraints, relations, or database performance changes.
---

# Database Design Skill

Process:

1. Understand business requirement.
2. Identify entities.
3. Define relations.
4. Add indexes for query patterns.
5. Add constraints.
6. Explain migration risk.
7. Update seed data if needed.

Rules:

- Every model has id, createdAt, updatedAt.
- Multi-tenant records include workspaceId.
- Foreign keys need indexes.
- Avoid nullable fields unless required.
- Prefer soft delete for business records.
