import { createService } from "./service.js";
import express from "express";
const service = await createService();
const host = express();
host.get("/", (_q, r) => r.redirect("/apps/handoverkit/"));
host.use("/apps/handoverkit", service.app);
const server = host.listen(Number(process.env.PORT ?? 4036), "0.0.0.0", () =>
  console.log("handoverkit listening"),
);
process.once("SIGTERM", () => {
  server.close();
  void service.dispose();
});
