# Architecture Rules

Use clean architecture principles.

Backend layers:

- Controller: HTTP only.
- DTO: validation and request/response shape.
- Service: business logic.
- Repository: database access.
- Guard: authorization.
- Entity/Mapper: output transformation.

Frontend layers:

- Route/page: composition only.
- Component: UI only.
- Hook: client behavior.
- API client: HTTP access.
- Schema: validation.

Rules:

- Do not mix business logic into controllers or UI components.
- Do not return raw database models to clients.
- Shared types live in packages/shared.
- UI primitives live in packages/ui.
- Cross-cutting config lives in packages/config.
