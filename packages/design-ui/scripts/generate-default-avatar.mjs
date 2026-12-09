/** Generate React artwork data from the single canonical SVG asset. */
import process from "node:process";
import { URL } from "node:url";
import { format } from "prettier";
import { readFile, writeFile } from "node:fs/promises";
const asset = new URL("../assets/avatar-default.svg", import.meta.url);
const output = new URL(
  "../src/components/base/display/default-avatar.generated.ts",
  import.meta.url,
);
const source = await readFile(asset, "utf8");
const attribute = (tag, name) =>
  tag.match(new RegExp(`\\b${name}="([^"]+)"`))?.[1];
const root = source.match(/<svg\b[^>]*>/)[0];
const transforms = [...source.matchAll(/<g\b[^>]*>/g)].map(([tag]) =>
  attribute(tag, "transform"),
);
const paths = [...source.matchAll(/<path\b[^>]*>/g)].map(([tag]) => ({
  d: attribute(tag, "d"),
  transform: attribute(tag, "transform"),
  strokeWidth: Number(attribute(tag, "stroke-width")),
}));
if (
  transforms.length !== 2 ||
  paths.length !== 2 ||
  paths.some((p) => !p.d || !p.transform || !p.strokeWidth)
)
  throw new Error("Invalid canonical avatar artwork");
const generated = await format(
  `// Generated from assets/avatar-default.svg; edit the SVG and regenerate.\nexport const defaultAvatarArtwork = ${JSON.stringify({ viewBox: attribute(root, "viewBox"), transforms, paths }, null, 2)} as const;\n`,
  { parser: "typescript" },
);
if (process.argv.includes("--check")) {
  if ((await readFile(output, "utf8")).replaceAll("\r\n", "\n") !== generated)
    throw new Error(
      "Default avatar artwork is stale; run node scripts/generate-default-avatar.mjs in design-ui",
    );
} else await writeFile(output, generated);
