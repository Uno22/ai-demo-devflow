# Feature Development Workflow

Use this for new features.

Steps:

1. Read:
   - memory-bank/product.md
   - memory-bank/architecture.md
   - memory-bank/progress.md

2. Use subagents for research:
   - Backend subagent: inspect API modules.
   - Frontend subagent: inspect UI/routes.
   - Database subagent: inspect schema/migrations/tests.

3. Create plan:
   - Files to change
   - API contract
   - DB changes
   - UI changes
   - Tests
   - Risks

4. Implement in small steps.

5. Validate:
   - pnpm lint
   - pnpm typecheck
   - pnpm test

6. Update:
   - memory-bank/progress.md
   - README.md if setup changed
   - API docs if endpoint changed
