# Threat model — reference implementation

## Assets and boundaries

- Locally generated opaque demo API token: `.local-data/api-token`, file mode 0600; never expose it in API docs, browser bundle or logs.
- Fictitious work items: JSON file in `.local-data`; server-derived owner, strict title contract.
- Generated documentation: public, fixed allowlisted files; no arbitrary filesystem path or command execution.
- Boundary: browser/request → bounded JSON parser → authentication/origin → strict schema → atomic file replacement.

## Threats and verification

| Threat | Mitigation | Verification |
|---|---|---|
| Unauthorized access | Constant-time hashed bearer comparison | Missing/incorrect token tests |
| Hostile browser origin | Same-origin check on protected API | Cross-origin mutation test |
| Oversized/malformed JSON | 8 KiB parser budget; generic errors | JSON size/syntax tests |
| Mass assignment/prototype keys | Strict Zod input; recursive unsafe-key rejection | Ownership and pollution-payload tests |
| Documentation drift | Shared runtime/schema registry | Parser and artifact equality checks |
| Missing initial state | Idempotent explicit seed | Token/seed repeatability test and HTTP smoke |

