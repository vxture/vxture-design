import { readFile, writeFile, readdir } from "node:fs/promises";
import { createHash } from "node:crypto";
import { resolve, relative, extname } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../", import.meta.url));
const ds = resolve(root, "packages/design-system/assets");
const manifest = JSON.parse(
  await readFile(resolve(ds, "manifest.json"), "utf8"),
);
const roots = {
  "design-system": ds,
  "design-ui": resolve(root, "packages/design-ui/assets"),
};
const roles = new Map();
for (const asset of manifest.assets) {
  const owner = asset.owner ?? "design-system";
  const register = (path, role) =>
    roles.set(resolve(roots[owner], path), {
      id: asset.id,
      owner,
      role,
      component: asset.component ?? null,
    });
  if (asset.master) register(asset.master, "master");
  for (const [state, path] of Object.entries(asset.variants ?? {}))
    register(path, state);
  for (const path of asset.files ?? [])
    register(path, asset.kind === "not-for-runtime" ? "archive" : "asset");
  for (const path of asset.exportOnlyVariants ?? [])
    register(path, "export-only");
}
const files = [];
async function collect(directory) {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const path = resolve(directory, entry.name);
    if (entry.isDirectory()) {
      await collect(path);
      continue;
    }
    if (
      ![".svg", ".png", ".gif", ".ico", ".jpg", ".jpeg", ".webp"].includes(
        extname(path),
      )
    )
      continue;
    const bytes = await readFile(path);
    files.push({
      path: relative(root, path).replaceAll("\\", "/"),
      ...roles.get(path),
      role: roles.get(path)?.role ?? "unclassified",
      bytes: bytes.length,
      sha256: createHash("sha256").update(bytes).digest("hex"),
    });
  }
}
for (const folder of Object.values(roots)) await collect(folder);
files.sort((a, b) => a.path.localeCompare(b.path));
const grouped = new Map();
for (const file of files)
  grouped.set(file.sha256, [...(grouped.get(file.sha256) ?? []), file.path]);
await writeFile(
  resolve(ds, "catalog.generated.json"),
  JSON.stringify(
    {
      schemaVersion: 1,
      generatedBy: "scripts/catalog-assets.mjs",
      evidence: "file catalog only; not validation or runtime evidence",
      files,
      identicalGroups: [...grouped.values()].filter(
        (paths) => paths.length > 1,
      ),
    },
    null,
    2,
  ) + "\n",
);
console.log(`Generated catalog for ${files.length} DS asset files.`);
