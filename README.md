# HandoverKit

**Leave the system—not a mystery. Executable contracts, measured onboarding and engineering decisions the next person can find.**

TypeScript · OpenAPI 3.1 · Zod · Next.js · Docker Compose  
Designed and engineered by **Kwitonda Sam Divin** · Kigali, Rwanda

[Quickstart](#start-here) · [API catalog](docs/API_CATALOG.md) · [Architecture decision](docs/ADR-001-executable-contracts.md) · [Threat model](docs/THREAT_MODEL.md) · [Operations](docs/OPERATIONS.md)

![HandoverKit: actual engineering documentation workspace](docs/media/workspace.webp)

## Why I built it

A project is not handed over just because someone received repository access. If setup instructions drift, API schemas do not match handlers, and operational assumptions live in the original author's head, the next engineer inherits uncertainty instead of a system.

I built HandoverKit as a working reference repository: one setup entry point, contracts generated from the same definitions that validate live requests, and a small application that proves the instructions reach a running service.

## Start here

Prerequisites: **Node 22 recommended** (minimum 20.19), npm and access to package registries. Run from the repository root:

```sh
npm run onboard
npm start
# http://localhost:4036/apps/handoverkit/
```

The onboarding command installs the lockfile, checks types and generated documentation, runs unit/security tests, builds the static frontend, seeds fictitious state and exercises a **real bound HTTP server**. It stops on any failure. No database credentials or third-party API account is required.

The seed stores an opaque development API token in `.local-data/api-token`, mode 0600, without printing it. Repeated seeding preserves the token and initial data. `npm run smoke` exercises authenticated seeded reads without exposing the credential.

## One source of truth

```mermaid
flowchart LR
