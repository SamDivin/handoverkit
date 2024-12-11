# Threat model — reference implementation

## Assets and boundaries

- Locally generated opaque demo API token: `.local-data/api-token`, file mode 0600; never expose it in API docs, browser bundle or logs.
- Fictitious work items: JSON file in `.local-data`; server-derived owner, strict title contract.
- Generated documentation: public, fixed allowlisted files; no arbitrary filesystem path or command execution.
- Boundary: browser/request → bounded JSON parser → authentication/origin → strict schema → atomic file replacement.

## Threats and verification

| Threat | Mitigation | Verification |
|---|---|---|
