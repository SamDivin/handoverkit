# Threat model — reference implementation

## Assets and boundaries

- Locally generated opaque demo API token: `.local-data/api-token`, file mode 0600; never expose it in API docs, browser bundle or logs.
- Fictitious work items: JSON file in `.local-data`; server-derived owner, strict title contract.
