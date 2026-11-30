/** Fingerprint the actual sources behind local rendered acceptance evidence. */
import { createHash } from "node:crypto";
import { readFile, readdir } from "node:fs/promises";
import { resolve, relative } from "node:path";
import { fileURLToPath } from "node:url";

export async function sourceDigest() {
  const root = fileURLToPath(new URL("../../", import.meta.url));
  const files = [];
  async function walk(path) {
    for (const entry of await readdir(path, { withFileTypes: true })) {
      const target = resolve(path, entry.name);
      if (entry.isDirectory()) await walk(target);
      else if (/\.(tsx?|mjs|css)$/.test(entry.name)) files.push(target);
    }
  }
  for (const folder of [
    "packages/design-ui/src",
    "packages/design-tokens/src",
    "packages/design-system/src",
    "packages/design-preview/src",
    "scripts/design-tokens",
    "scripts/acceptance",
  ])
    await walk(resolve(root, folder));
  const hash = createHash("sha256");
  for (const file of files.sort((a, b) => a.localeCompare(b))) {
    hash.update(relative(root, file).replaceAll("\\", "/"));
    hash.update("\0");
    hash.update(await readFile(file));
    hash.update("\0");
  }
  return hash.digest("hex");
}
