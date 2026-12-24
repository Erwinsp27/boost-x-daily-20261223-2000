import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? "/bot";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const raw = readFileSync(join(botDir, "POSTS.json"));
const data = JSON.parse(raw.toString("utf8"));
if (!Array.isArray(data.posts) || data.posts.length < 1 || data.posts.length > 4) {
  throw new Error("POSTS.json must list 1 to 4 posts");
}
for (const url of data.posts) {
  if (!/^https:\/\/x\.com\/[A-Za-z0-9_]+\/status\/\d+$/.test(url)) {
    throw new Error(`not an X post address: ${url}`);
  }
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "POSTS.json"), raw);
// Entry for boost-x-daily-20261223-2000.
