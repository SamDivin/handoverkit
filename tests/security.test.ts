import { it, expect } from "vitest";
import request from "supertest";
import { referenceApi } from "../src/server/reference.js";
const token = "test-only-reference-token-not-production",
  headers = { Authorization: "Bearer " + token };
it("missing and incorrect opaque bearer tokens cannot read or write seeded items", async () => {
  const app = referenceApi(token);
  expect((await request(app).get("/api/work-items")).status).toBe(401);
  expect(
    (
      await request(app)
        .post("/api/work-items")
        .set("Authorization", "Bearer wrong")
        .send({ title: "Valid title" })
    ).status,
  ).toBe(401);
});
it("a hostile origin cannot mutate with an otherwise valid bearer token", async () => {
  expect(
    (
      await request(referenceApi(token))
        .post("/api/work-items")
        .set(headers)
        .set("Origin", "https://attacker.example")
        .send({ title: "Valid title" })
    ).status,
  ).toBe(403);
});
it("oversized JSON is rejected before a reference record can be created", async () => {
  expect(
    (
      await request(referenceApi(token))
        .post("/api/work-items")
        .set(headers)
        .send({ title: "x".repeat(16384) })
    ).status,
  ).toBe(413);
});
it("nested prototype pollution keys and injected ownership fields are rejected", async () => {
  for (const body of [
    '{"title":"Valid title","__proto__":{"isAdmin":true}}',
    '{"title":"Valid title","owner":"admin"}',
  ])
    expect(
      (
        await request(referenceApi(token))
          .post("/api/work-items")
          .set(headers)
          .set("Content-Type", "application/json")
          .send(body)
      ).status,
    ).toBe(400);
  expect(({} as any).isAdmin).toBeUndefined();
});
it("invalid body shapes and malformed JSON fail closed without leaking internals", async () => {
  const app = referenceApi(token);
  expect(
    (
      await request(app)
        .post("/api/work-items")
        .set(headers)
        .send({ title: "a" })
    ).status,
  ).toBe(400);
  const r = await request(app)
    .post("/api/work-items")
    .set(headers)
    .set("Content-Type", "application/json")
    .send("{bad");
  expect(r.status).toBe(400);
  expect(r.body).toEqual({ error: "INVALID_REQUEST" });
});

it("documentation routes reject inherited/traversal keys and never expose the seeded opaque token", async () => {
  const { createService } = await import("../src/server/service.js"),
    fs = await import("node:fs"),
    crypto = await import("node:crypto");
  const old = process.env.DATA_DIR,
    dir = ".cache-doc-guard-" + crypto.randomUUID();
  process.env.DATA_DIR = dir;
  let s: Awaited<ReturnType<typeof createService>> | undefined;
  try {
    s = await createService();
    for (const key of ["__proto__", "constructor", "..%2Fapi-token"])
      expect((await request(s.app).get("/api/documents/" + key)).status).toBe(
        404,
      );
    const schema = await request(s.app).get("/api/openapi.json");
    expect(schema.status).toBe(200);
    expect(JSON.stringify(schema.body)).not.toContain(
      fs.readFileSync(dir + "/api-token", "utf8"),
    );
    expect((await request(s.app).get("/api/documents/catalog")).status).toBe(
      200,
    );
  } finally {
    await s?.dispose();
    fs.rmSync(dir, { recursive: true, force: true });
    if (old === undefined) delete process.env.DATA_DIR;
    else process.env.DATA_DIR = old;
  }
});
