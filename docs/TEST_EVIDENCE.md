# Verification record

## HandoverKit

- Four API contract/seed/storage cases plus six security/metadata-access cases: **10 ordinary cases pass**. The security cases include inherited/traversal document-key rejection and proof the OpenAPI response omits the seeded opaque token.
- Parser-valid OpenAPI 3.1 and generated Markdown are compared to the actual source/runtime contract registry. Three reference operations execute and validate their response schemas.
- Final isolated-source `npm run onboard`: **38.747 seconds**, warm npm cache, disk-backed `/var/tmp`, no ancestor node_modules, prebuilt export or preseeded data. The same README entry point installs, checks types/docs, runs all/security tests, builds, seeds and exercises a bound HTTP server. Source fingerprint and exact conditions are in [the measured report](evidence/clean-onboarding.json).
- An earlier `/tmp` tmpfs installation was OOM-killed. The failure log is retained; corrected measurement uses disk-backed storage. This is a scripted host run, not a fresh-human study, uncached-network promise or Docker benchmark.
- Docker/Compose definitions are supplied; no daemon is available here, so container execution remains unverified.

## Quarter-wide regression boundary

- 38 ordinary local cases + nine PostgreSQL API cases = **47 successful regular case executions**. SafeScan's 42-execution negative-control matrix is reported separately; its six deliberate failures are not labelled ordinary passes. Additional onboarding/security reruns are not inflated into unique cases.
- Three standalone npm ci/typecheck/Next.js 16.5.0 production exports passed with each repository's own lockfile/dependencies. No reliance on an ancestor node_modules is needed for the measured HandoverKit run.
- Chromium: **17/17 checks**, zero page exceptions and zero CSP errors. All three apps fit 360px with no clipped headings. The aggregate report covers the full quarter, not 17 tests for this individual app.
- Automated axe A/AA scans report zero violations for the tested desktop states. This is not complete WCAG conformance, a screen-reader audit or native accessibility certification.
- **37/37 HTTP checks** (root + all 36 apps); **4/4 LRU/socket regressions**, including MenuFlow eviction/remount/broadcast.
- Root/three app/native Node advisory snapshots report zero known findings when checked. Pattern/link checks are additional hygiene, not independent security certification.

## Remaining acceptance gates

Native hardware-backed storage/biometric/device sync, executed Docker/Compose, fresh-human onboarding, production identity, TLS/secrets, reviewed migrations/runtime privileges, backups/recovery/retention and independent security/load review remain open as applicable. Remote source publication is verified in PUBLICATION.md; no remote CI success is inferred from local results.
