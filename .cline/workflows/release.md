# Release Workflow

Use this before release.

Checklist:

1. Read memory-bank/progress.md.
2. Check pending TODOs.
3. Run:
   - pnpm lint
   - pnpm typecheck
   - pnpm test
   - pnpm test:e2e
4. Check env example.
5. Check migrations.
6. Update changelog.
7. Build Docker images.
8. Summarize release notes.

Do not push tags or deploy without approval.
