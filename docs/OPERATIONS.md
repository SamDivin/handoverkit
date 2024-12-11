# Operations and onboarding

## Preconditions

Node 22 recommended (minimum 20.19), npm, internet access to package registries and an available local port. No external API account or database is required for the small reference store. If network policy blocks package registries, install dependencies from an approved mirror before timing onboarding.

## One setup entry point

```sh
npm run onboard
```

The checked-in `scripts/onboard.sh` performs `npm ci`, typecheck, generated-doc drift/parser checks, the full test suite, the security suite, production web build, idempotent seeding and actual HTTP smoke. Any failed step stops the script. Then:

```sh
npm start
# http://localhost:4036/apps/handoverkit/
```

The token is in `.local-data/api-token` (0600), not printed. `npm run smoke` reads it locally and verifies authenticated seeded reads without exposing it. Delete `.local-data` only to reset fictitious local state. Existing token/state survives repeated seed commands.

## API and docs

`npm run docs:generate` regenerates `docs/openapi.json` and `docs/API_CATALOG.md`. `npm run docs:check` validates OpenAPI 3.1 and compares committed artifacts to the shared source. Runtime handlers validate responses too. Metadata/document routes are public and fixed-allowlisted; the reference health/list/create operations are enumerated in the catalog.

## Clean-run acceptance

A separate timed source-copy run installs its own node_modules in disk-backed `/var/tmp`, with no ancestor workspace dependencies, prebuilt export or preseeded data. It invokes the same README command and records elapsed seconds, steps, cache conditions and result in `docs/evidence/clean-onboarding.json`. This is a scripted warm-package-cache local-host result, not a study with a fresh human engineer, an uncached network guarantee or a container test. The under-ten-minute claim is scoped accordingly.

## Container path — not executed here

```sh
export HANDOVER_API_TOKEN="$(openssl rand -hex 32)"
docker compose up --build
```

Docker/Compose and OpenSSL are additional prerequisites for this path. The image verifies contracts/tests before building, seeds a writable named data volume and runs as non-root. No Docker daemon is available in the verification sandbox, so container boot, readiness and its ten-minute path remain unverified. Do not confuse supplied manifests with executed evidence.

## Deployment gates

In production mode HANDOVER_API_TOKEN must be explicitly configured. The API is an instructional reference, not a production IdP/storage platform. Review TLS, token lifecycle/secrets, runtime permissions, reverse-proxy trust, rate limiting, logging redaction, file backup/restore, retention and independent security/load review. Supplied remote CI workflows are not proof they have run. See the threat model and security-reporting policy.
