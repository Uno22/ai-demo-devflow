Thêm .clinerules/08-auto-coding-safety.md

```
# Auto Coding Safety

For automated issue-to-PR work:

Never:

- Modify authentication logic without explicit issue requirement.
- Modify payment, billing, security, or permission logic automatically.
- Delete files unless explicitly required.
- Change public API contracts silently.
- Touch more than 15 files without stopping.
- Disable tests, lint, typecheck, or validation.
- Commit secrets or env values.

Always:

- Keep changes scoped to the issue.
- Add or update tests.
- Update memory-bank/progress.md.
- Open PR instead of pushing to main.
- Explain risks in PR description.
```
