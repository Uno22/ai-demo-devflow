# Security Rules

Never:

- Log passwords, JWTs, refresh tokens, API keys, or secrets.
- Trust client-provided roles.
- Build SQL manually.
- Disable validation to make tests pass.
- Add public admin endpoints.

Always:

- Validate input.
- Authorize by workspace ownership.
- Use RBAC guards.
- Paginate list endpoints.
- Sanitize user-generated content.
- Add audit logs for sensitive actions.
- Separate authentication and authorization.

Security summary must include:

1. Threats considered.
2. Files changed.
3. Tests added.
4. Remaining risks.
