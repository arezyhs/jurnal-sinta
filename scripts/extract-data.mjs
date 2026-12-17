import fs from "node:fs/promises";
import path from "node:path";

const ROOT = path.resolve(import.meta.dirname, "..");
const dataDir = path.join(ROOT, "data");
const KEY = "jsi-2026-12-13-amber";
const checkOnly = process.argv.includes("--check");

const source = await fs.readFile(path.join(dataDir, "journals.js"), "utf8");
const match = source.match(/window\.__JD="([^"]+)"/);
if (!match) throw new Error("Payload data/journals.js tidak ditemukan.");

const raw = Buffer.from(match[1], "base64");
const decoded = Buffer.allocUnsafe(raw.length);
for (let i = 0; i < raw.length; i += 1) {
  decoded[i] = raw[i] ^ KEY.charCodeAt(i % KEY.length);
}

const data = JSON.parse(decoded.toString("utf8"));
if (!Array.isArray(data.j) || !data.m) throw new Error("Struktur payload tidak valid.");

if (checkOnly) {
  console.log(`Payload valid: ${data.j.length} jurnal, updatedAt=${data.m.updatedAt}`);
  process.exit(0);
}

await fs.writeFile(
  path.join(dataDir, "journals.json"),
  JSON.stringify(data.j, null, 2) + "\n",
  "utf8"
);
await fs.writeFile(
  path.join(dataDir, "meta.json"),
  JSON.stringify(data.m, null, 2) + "\n",
  "utf8"
);

console.log(`Sumber dipulihkan: ${data.j.length} jurnal, updatedAt=${data.m.updatedAt}`);
