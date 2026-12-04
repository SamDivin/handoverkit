# HandoverKit

> **Current repository status:** Public personal repository [SamDivin/handoverkit](https://github.com/SamDivin/handoverkit). [Publication and timeline provenance](docs/PUBLICATION.md). Earlier pending-publication notes below are retained local-handover snapshots, superseded by this record.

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
  A[Typed operation and schema registry] --> B[Runtime request / response validation]
  A --> C[Generated OpenAPI 3.1]
  A --> D[Generated Markdown API catalog]
  A --> E[Executable contract tests]
  C --> F[Parser + committed-artifact drift check]
  D --> F
```

The reference API intentionally has three operations: health, list work items and create a work item. Its small size makes the contract inspectable. Read-only documentation metadata routes are explicitly separate from this business API catalog.

## Verification

- **Four contract/seed/storage cases** and **six adversarial security cases**.
- OpenAPI parser validation plus exact committed-artifact comparison.
- Authentication, hostile origins, oversized/malformed JSON, prototype keys and injected ownership are tested.
- A separate clean-directory onboarding run records its real elapsed time and cache conditions in [the evidence record](docs/TEST_EVIDENCE.md). No ancestor workspace dependencies, prebuilt web export or preseeded data are allowed in that run.

The ten-minute acceptance claim is scoped to the recorded **scripted local-host run**. It is not a fresh-human onboarding study, uncached-network promise or executed Docker benchmark.

## Container path

```sh
export HANDOVER_API_TOKEN="$(openssl rand -hex 32)"
docker compose up --build
```

Docker/Compose and OpenSSL are additional prerequisites for this path. The supplied image runs contract/security checks before building, seeds a writable named data volume and starts as a non-root user. **Docker is not available in the verification sandbox; container boot and timing remain unverified.**

## Design boundaries

The reference application uses an opaque development token and single-process JSON storage. It is not a production identity system, distributed database, multi-tenant platform or general-purpose framework generator. TLS, token lifecycle, rate limiting, backups, retention and independent deployment/security review remain explicit gates. [Threat model](docs/THREAT_MODEL.md).

## Project context

Part of my retrospective Engineering Progression portfolio. The December 2024 position is a curriculum label, not a claim of contemporaneous development. Planned **public** personal repository `SamDivin/handoverkit`; see the [publication record](docs/PUBLICATION.md). CI definitions are supplied, not advertised as remotely successful. No production adoption or license grant is invented.
