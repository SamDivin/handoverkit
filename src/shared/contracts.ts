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
