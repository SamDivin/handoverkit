import { z } from "zod";
export const workInput = z
  .object({ title: z.string().trim().min(3).max(120) })
  .strict();
export const workItem = z
  .object({
    id: z.string().uuid(),
    title: z.string(),
    status: z.literal("OPEN"),
    owner: z.literal("sam"),
    createdAt: z.iso.datetime(),
  })
  .strict();
export const contracts = [
  {
    method: "get",
    path: "/api/health",
    summary: "Inspect process readiness",
    public: true,
    response: z
      .object({ service: z.literal("handoverkit"), status: z.literal("ok") })
      .strict(),
  },
  {
    method: "get",
    path: "/api/work-items",
    summary: "List seeded reference work items",
    public: false,
    response: z.object({ items: z.array(workItem) }).strict(),
  },
  {
    method: "post",
    path: "/api/work-items",
    summary: "Create a strictly validated work item",
    public: false,
    request: workInput,
    response: workItem,
  },
] as const;
export function openapi() {
  return {
    openapi: "3.1.0",
    info: {
      title: "HandoverKit reference API",
      version: "1.0.0",
      description:
        "Executable documentation fixture. Opaque development bearer token; not a production IdP.",
    },
    servers: [{ url: "/apps/handoverkit" }],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: "http",
          scheme: "bearer",
          description: "Locally generated opaque development token",
        },
      },
    },
    paths: Object.fromEntries(
      [...new Set(contracts.map((c) => c.path))].map((path) => [
        path,
        Object.fromEntries(
          contracts
            .filter((c) => c.path === path)
            .map((c) => [
              c.method,
              {
                summary: c.summary,
                security: c.public ? [] : [{ bearerAuth: [] }],
                ...("request" in c
                  ? {
                      requestBody: {
                        required: true,
                        content: {
                          "application/json": {
                            schema: z.toJSONSchema(c.request),
                          },
                        },
                      },
                    }
                  : {}),
                responses: {
                  [c.method === "post" ? "201" : "200"]: {
                    description: "Successful response",
                    content: {
                      "application/json": {
                        schema: z.toJSONSchema(c.response),
                      },
                    },
                  },
                  ...(!c.public
                    ? {
                        "401": {
                          description: "Missing or invalid bearer token",
                        },
                        "403": { description: "Origin rejected" },
                      }
                    : {}),
                  ...(c.method === "post"
                    ? {
                        "400": {
                          description:
                            "Strict schema or unsafe object rejected",
                        },
                        "413": { description: "JSON body exceeds 8 KiB" },
                      }
                    : {}),
                },
              },
            ]),
        ),
      ]),
    ),
  };
}
export function catalog() {
  return (
    "# Generated API catalog\n\nGenerated from `src/shared/contracts.ts`; do not edit by hand. The same schemas validate requests and responses at runtime.\n\n| Method | Path | Authentication | Purpose |\n|---|---|---|---|\n" +
    contracts
      .map(
        (c) =>
          `| ${c.method.toUpperCase()} | \`${c.path}\` | ${c.public ? "Public" : "Opaque development bearer"} | ${c.summary} |`,
      )
      .join("\n") +
    "\n\nDownload [OpenAPI 3.1](openapi.json). Documentation-artifact routes serve static/read-only metadata and are not part of the reference business API contract.\n"
  );
}
