/** Generate React artwork data from the single canonical SVG asset. */
import process from "node:process";
import { URL } from "node:url";
import { format } from "prettier";
import { readFile, writeFile } from "node:fs/promises";
const asset = new URL("../assets/identity/user/default.svg", import.meta.url);
const output = new URL(
  "../src/components/base/display/default-avatar.generated.ts",
  import.meta.url,
);
const source = await readFile(asset, "utf8");
const attribute = (tag, name) =>
  tag.match(new RegExp(`\\b${name}="([^"]+)"`))?.[1];
const root = source.match(/<svg\b[^>]*>/)[0];
const circles = [...source.matchAll(/<circle\b[^>]*>/g)].map(([tag]) => ({
  cx: Number(attribute(tag, "cx")),
  cy: Number(attribute(tag, "cy")),
  r: Number(attribute(tag, "r")),
  fill: attribute(tag, "fill"),
}));
const rectangles = [...source.matchAll(/<rect\b[^>]*>/g)].map(([tag]) => ({
  x: Number(attribute(tag, "x")),
  y: Number(attribute(tag, "y")),
  width: Number(attribute(tag, "width")),
  height: Number(attribute(tag, "height")),
  rx: Number(attribute(tag, "rx")),
  fill: attribute(tag, "fill"),
}));
const generated = await format(
  `// Generated from assets/identity/user/default.svg; edit the SVG and regenerate.\nexport const defaultAvatarArtwork = ${JSON.stringify({ viewBox: attribute(root, "viewBox"), circles, rectangles }, null, 2)} as const;\n`,
  { parser: "typescript" },
);
if (process.argv.includes("--check")) {
  if ((await readFile(output, "utf8")).replaceAll("\r\n", "\n") !== generated)
    throw new Error(
      "Default avatar artwork is stale; run node scripts/generate-default-avatar.mjs in design-ui",
    );
} else await writeFile(output, generated);
