# HandoverKit

**Leave the system—not a mystery. Executable contracts, measured onboarding and engineering decisions the next person can find.**

TypeScript · OpenAPI 3.1 · Zod · Next.js · Docker Compose  
Designed and engineered by **Kwitonda Sam Divin** · Kigali, Rwanda

[Quickstart](#start-here) · [API catalog](docs/API_CATALOG.md) · [Architecture decision](docs/ADR-001-executable-contracts.md) · [Threat model](docs/THREAT_MODEL.md) · [Operations](docs/OPERATIONS.md)

![HandoverKit: actual engineering documentation workspace](docs/media/workspace.webp)

## Why I built it

A project is not handed over just because someone received repository access. If setup instructions drift, API schemas do not match handlers, and operational assumptions live in the original author's head, the next engineer inherits uncertainty instead of a system.

I built HandoverKit as a working reference repository: one setup entry point, contracts generated from the same definitions that validate live requests, and a small application that proves the instructions reach a running service.

