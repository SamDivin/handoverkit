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
