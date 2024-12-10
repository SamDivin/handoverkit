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
