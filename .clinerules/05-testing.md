# Testing Rules

Testing is required for production features.

Backend:

- Unit test services.
- Integration test repositories when needed.
- E2E test important API flows.
- Mock external services.

Frontend:

- Test critical components.
- Test form validation.
- Use Playwright for main user flows.

Before completing task, run relevant commands:

- pnpm lint
- pnpm typecheck
- pnpm test
- pnpm test:e2e when needed
