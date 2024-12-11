# Verification record

## HandoverKit

- Four API contract/seed/storage cases plus six security/metadata-access cases: **10 ordinary cases pass**. The security cases include inherited/traversal document-key rejection and proof the OpenAPI response omits the seeded opaque token.
- Parser-valid OpenAPI 3.1 and generated Markdown are compared to the actual source/runtime contract registry. Three reference operations execute and validate their response schemas.
- Final isolated-source `npm run onboard`: **38.747 seconds**, warm npm cache, disk-backed `/var/tmp`, no ancestor node_modules, prebuilt export or preseeded data. The same README entry point installs, checks types/docs, runs all/security tests, builds, seeds and exercises a bound HTTP server. Source fingerprint and exact conditions are in [the measured report](evidence/clean-onboarding.json).
- An earlier `/tmp` tmpfs installation was OOM-killed. The failure log is retained; corrected measurement uses disk-backed storage. This is a scripted host run, not a fresh-human study, uncached-network promise or Docker benchmark.
- Docker/Compose definitions are supplied; no daemon is available here, so container execution remains unverified.

## Quarter-wide regression boundary
