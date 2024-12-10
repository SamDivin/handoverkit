# Generated API catalog

Generated from `src/shared/contracts.ts`; do not edit by hand. The same schemas validate requests and responses at runtime.

| Method | Path | Authentication | Purpose |
|---|---|---|---|
| GET | `/api/health` | Public | Inspect process readiness |
| GET | `/api/work-items` | Opaque development bearer | List seeded reference work items |
| POST | `/api/work-items` | Opaque development bearer | Create a strictly validated work item |

Download [OpenAPI 3.1](openapi.json). Documentation-artifact routes serve static/read-only metadata and are not part of the reference business API contract.
