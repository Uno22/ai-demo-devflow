# API Notes

Base prefix:

/api/v1

Main modules:

- auth
- users
- workspaces
- projects
- tasks
- ai
- audit-logs

Auth:

- POST /auth/register
- POST /auth/login
- POST /auth/refresh
- POST /auth/logout

Workspace:

- GET /workspaces
- POST /workspaces
- GET /workspaces/:id
- PATCH /workspaces/:id
- DELETE /workspaces/:id

Tasks:

- GET /projects/:projectId/tasks
- POST /projects/:projectId/tasks
- PATCH /tasks/:id
- DELETE /tasks/:id
