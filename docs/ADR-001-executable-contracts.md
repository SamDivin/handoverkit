# ADR 001 — One contract source, three consumers

**Status:** accepted.

## Context

A handover fails when a schema in a wiki and a request handler drift apart. A generated file alone is not evidence that the runtime enforces it.

## Decision

Define each reference operation and its Zod request/response schemas in `src/shared/contracts.ts`. Use that registry to mount the actual Express handlers, generate an OpenAPI 3.1 document and a Markdown API catalog, and drive contract tests. CI rejects stale generated artifacts and validates the OpenAPI with a parser.

## Consequences

The API surface is intentionally small: health plus list/create work items. It is a reproducible reference, not a generic code-generation platform. The seed creates an opaque local bearer token and one fictitious item; it never prints the token. Documentation metadata routes are explicitly outside the reference business API list. No production IdP or hostile-database-owner guarantee is implied.
