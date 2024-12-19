import { createService } from "./service.js";
import express from "express";
const service = await createService();
const host = express();
host.get("/", (_q, r) => r.redirect("/apps/handoverkit/"));
host.use("/apps/handoverkit", service.app);
