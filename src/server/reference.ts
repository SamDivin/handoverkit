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
