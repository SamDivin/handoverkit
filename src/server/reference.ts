import express, {
  type Request,
  type Response,
  type NextFunction,
} from "express";
import crypto from "node:crypto";
import { contracts } from "../shared/contracts.js";
export type Store = { items: any[]; save: () => void };
export function referenceApi(
  token: string,
  store: Store = { items: [], save: () => {} },
) {
  if (token.length < 24) throw Error("API_TOKEN_TOO_SHORT");
  const app = express();
  app.disable("x-powered-by");
  app.use(express.json({ limit: "8kb" }));
  function unsafe(v: unknown, depth = 0): boolean {
    return (
      depth > 16 ||
      Boolean(
        v &&
          typeof v === "object" &&
          Object.keys(v).some(
            (k) =>
              ["__proto__", "constructor", "prototype"].includes(k) ||
              unsafe((v as any)[k], depth + 1),
          ),
      )
    );
  }
  for (const c of contracts)
    (app as any)[c.method](c.path, (q: Request, r: Response) => {
      if (!c.public) {
        const submitted =
            q.get("authorization")?.match(/^Bearer (\S+)$/)?.[1] ?? "",
          a = crypto.createHash("sha256").update(submitted).digest(),
          b = crypto.createHash("sha256").update(token).digest();
        if (!crypto.timingSafeEqual(a, b)) {
          r.status(401).json({ error: "INVALID_TOKEN" });
          return;
        }
        const origin = q.get("origin");
        if (
          origin &&
          origin !==
            (q.get("x-forwarded-proto") ?? q.protocol) + "://" + q.get("host")
        ) {
          r.status(403).json({ error: "ORIGIN_REJECTED" });
          return;
        }
      }
      if (c.method === "post") {
        if (unsafe(q.body)) {
          r.status(400).json({ error: "UNSAFE_OBJECT" });
          return;
        }
        const parsed = c.request.safeParse(q.body);
        if (!parsed.success) {
          r.status(400).json({ error: "VALIDATION_ERROR" });
          return;
        }
        const value = c.response.parse({
          id: crypto.randomUUID(),
          title: parsed.data.title,
          status: "OPEN",
          owner: "sam",
          createdAt: new Date().toISOString(),
        });
        store.items.push(value);
        store.save();
        r.status(201).json(value);
        return;
      }
      r.json(
        c.response.parse(
          c.path === "/api/health"
            ? { service: "handoverkit", status: "ok" }
            : { items: store.items },
        ),
      );
    });
  app.use((e: any, _q: Request, r: Response, _n: NextFunction) =>
    r
      .status(e.type === "entity.too.large" ? 413 : 400)
      .json({
        error:
          e.type === "entity.too.large"
            ? "PAYLOAD_TOO_LARGE"
            : "INVALID_REQUEST",
      }),
  );
  return app;
}
