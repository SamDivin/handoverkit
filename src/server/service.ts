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
