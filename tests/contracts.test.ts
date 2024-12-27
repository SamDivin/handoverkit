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
