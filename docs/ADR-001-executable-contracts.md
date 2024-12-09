# ADR 001 — One contract source, three consumers

**Status:** accepted.

## Context

A handover fails when a schema in a wiki and a request handler drift apart. A generated file alone is not evidence that the runtime enforces it.

## Decision

Define each reference operation and its Zod request/response schemas in `src/shared/contracts.ts`. Use that registry to mount the actual Express handlers, generate an OpenAPI 3.1 document and a Markdown API catalog, and drive contract tests. CI rejects stale generated artifacts and validates the OpenAPI with a parser.
