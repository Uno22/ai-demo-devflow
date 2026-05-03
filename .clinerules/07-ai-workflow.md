# AI Workflow Rules

When using Cline:

- Use Plan mode for architecture, large features, migrations, and refactors.
- Use Act mode only after plan is clear.
- Use subagents for read-only research across frontend, backend, database, and tests.
- Use MCP for external context such as GitHub, database, browser, and docs.
- Do not let subagents edit files.
- Keep prompts specific and scoped.
- Prefer one feature per task.

For large tasks:

1. Ask subagents to inspect relevant areas.
2. Summarize findings.
3. Create implementation plan.
4. Implement in small steps.
5. Validate with tests.
6. Update memory-bank.
