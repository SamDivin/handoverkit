import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { fileURLToPath } from "node:url";
export const root = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  "../..",
);
export function seed(
  dir = process.env.DATA_DIR ?? path.join(root, ".local-data"),
) {
  fs.mkdirSync(dir, { recursive: true, mode: 0o700 });
  const tokenFile = path.join(dir, "api-token"),
    itemsFile = path.join(dir, "work-items.json");
  if (!fs.existsSync(tokenFile))
    fs.writeFileSync(tokenFile, crypto.randomBytes(32).toString("hex"), {
      mode: 0o600,
    });
  if (!fs.existsSync(itemsFile))
    fs.writeFileSync(
      itemsFile,
      JSON.stringify(
        [
          {
            id: "2169a80a-b03a-437f-b056-4d67367d3b02",
            title: "Review the first architectural decision",
            status: "OPEN",
            owner: "sam",
            createdAt: "2024-12-01T08:00:00.000Z",
          },
        ],
        null,
        2,
      ),
      { mode: 0o600 },
    );
  return { dir, tokenFile, itemsFile };
}
