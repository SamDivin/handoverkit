import { it, expect } from "vitest";
import request from "supertest";
import SwaggerParser from "@apidevtools/swagger-parser";
import fs from "node:fs";
import { openapi, catalog, contracts } from "../src/shared/contracts.js";
import { referenceApi } from "../src/server/reference.js";
import { seed } from "../src/server/seed.js";
import crypto from "node:crypto";
it("generated OpenAPI is parser-valid 3.1 and committed artifacts match the executable source", async () => {
  await expect(SwaggerParser.validate(openapi() as any)).resolves.toBeTruthy();
  expect(JSON.parse(fs.readFileSync("docs/openapi.json", "utf8"))).toEqual(
    openapi(),
  );
  expect(fs.readFileSync("docs/API_CATALOG.md", "utf8")).toBe(catalog());
});
it("every declared reference operation has an executable matching response schema", async () => {
  const token = "test-only-contract-verification-token",
    app = referenceApi(token);
  for (const c of contracts) {
    const req = (request(app) as any)
      [c.method](c.path)
      .set("Authorization", "Bearer " + token);
    const r = await ("request" in c
      ? req.send({ title: "Read the architecture decision" })
      : req);
    expect(r.status).toBe(c.method === "post" ? 201 : 200);
    expect(c.response.safeParse(r.body).success).toBe(true);
  }
});
it("idempotent seeding preserves the token and creates exactly one demonstration record", () => {
  const dir = ".cache-seed-" + crypto.randomUUID();
  try {
    const a = seed(dir),
      token = fs.readFileSync(a.tokenFile, "utf8");
    seed(dir);
    expect(fs.readFileSync(a.tokenFile, "utf8")).toBe(token);
    expect(JSON.parse(fs.readFileSync(a.itemsFile, "utf8"))).toHaveLength(1);
    expect(fs.statSync(a.tokenFile).mode & 0o777).toBe(0o600);
  } finally {
    fs.rmSync(dir, { recursive: true, force: true });
  }
});
it("reference writes persist through the injected storage contract with server-derived ownership", async () => {
  const store = {
      items: [] as any[],
      save: () => {
        saved++;
      },
    },
    token = "test-only-storage-contract-token";
  let saved = 0;
  const app = referenceApi(token, store),
    r = await request(app)
      .post("/api/work-items")
      .set("Authorization", "Bearer " + token)
      .send({ title: "Verify handover acceptance" });
  expect(r.status).toBe(201);
  expect(r.body.owner).toBe("sam");
  expect(store.items).toHaveLength(1);
  expect(saved).toBe(1);
});
