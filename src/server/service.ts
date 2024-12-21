import express from "express";
import fs from "node:fs";
import path from "node:path";
import { referenceApi } from "./reference.js";
import { mountStatic } from "./static.js";
import { root, seed } from "./seed.js";
import { openapi } from "../shared/contracts.js";
export async function createService() {
  if (process.env.NODE_ENV === "production" && !process.env.HANDOVER_API_TOKEN)
    throw Error(
      "Configure HANDOVER_API_TOKEN for production-mode demo hosting",
    );
  const files = seed(),
    token =
      process.env.HANDOVER_API_TOKEN ??
      fs.readFileSync(files.tokenFile, "utf8"),
    items = JSON.parse(fs.readFileSync(files.itemsFile, "utf8")),
    app = express();
  app.use(
    referenceApi(token, {
      items,
      save: () => {
        const tmp = files.itemsFile + ".tmp";
        fs.writeFileSync(tmp, JSON.stringify(items, null, 2), { mode: 0o600 });
        fs.renameSync(tmp, files.itemsFile);
      },
    }),
  );
  app.get("/api/openapi.json", (_q, r) => r.json(openapi()));
  app.get("/api/readiness", (_q, r) => {
    const f = path.join(root, "docs/evidence/clean-onboarding.json");
    r.json({
      report: fs.existsSync(f) ? JSON.parse(fs.readFileSync(f, "utf8")) : null,
      containerExecution: "not verified",
      scope:
        "Measured clean-directory scripted run, not a fresh human or Docker measurement",
    });
  });
  const documents: Record<string, string> = {
    catalog: "API_CATALOG.md",
    threat: "THREAT_MODEL.md",
    adr: "ADR-001-executable-contracts.md",
    runbook: "OPERATIONS.md",
  };
  app.get("/api/documents/:key", (q, r) => {
    const f = Object.hasOwn(documents, q.params.key)
      ? documents[q.params.key]
      : undefined;
    if (!f) {
      r.status(404).json({ error: "DOCUMENT_NOT_FOUND" });
      return;
    }
    const file = path.join(root, "docs", f);
    if (!fs.existsSync(file)) {
      r.status(404).json({ error: "DOCUMENT_NOT_BUILT" });
      return;
    }
    r.type("text/plain").send(fs.readFileSync(file, "utf8"));
  });
  mountStatic(app, root);
  return { app, dispose: async () => {} };
}
