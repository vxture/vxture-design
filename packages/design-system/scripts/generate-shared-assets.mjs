/** One canonical AI avatar; regenerate the portable source at every package build. */
import { readFile, writeFile } from "node:fs/promises";
import process from "node:process";
import { URL } from "node:url";
import { format } from "prettier";
const asset = new URL(
  "../assets/identity/agent/default-static.png",
  import.meta.url,
);
const output = new URL(
  "../src/components/shell/agent-assets.ts",
  import.meta.url,
);
const bytes = await readFile(asset);
let animatedBytes;
try {
  animatedBytes = await readFile(
    new URL("../assets/identity/agent/default-animated.gif", import.meta.url),
  );
} catch (error) {
  if (error.code !== "ENOENT") throw error;
}
const source = await format(
  `// Generated from assets/identity/agent/default-static.png; do not copy or edit the data URL.\nexport const agentStaticSrc: string = "data:image/png;base64,${bytes.toString("base64")}";\nexport const agentAnimatedSrc: string | undefined = ${animatedBytes ? JSON.stringify("data:image/gif;base64," + animatedBytes.toString("base64")) : "undefined"};\n`,
  { parser: "typescript" },
);
if (process.argv.includes("--check")) {
  if ((await readFile(output, "utf8")).replaceAll("\r\n", "\n") !== source)
    throw new Error(
      "Agent avatar source is stale; regenerate from the canonical asset",
    );
} else await writeFile(output, source);

const tenantAsset = new URL(
  "../assets/identity/tenant/default.png",
  import.meta.url,
);
const tenantOutput = new URL(
  "../src/components/shell/tenant-assets.ts",
  import.meta.url,
);
const tenantBytes = await readFile(tenantAsset);
const tenantSource = await format(
  `// Generated from assets/identity/tenant/default.png; edit the canonical PNG.\nexport const tenantDefaultLogoSrc: string = "data:image/png;base64,${tenantBytes.toString("base64")}";\n`,
  { parser: "typescript" },
);
if (process.argv.includes("--check")) {
  if (
    (await readFile(tenantOutput, "utf8")).replaceAll("\r\n", "\n") !==
    tenantSource
  )
    throw new Error(
      "Tenant default logo source is stale; regenerate from the canonical PNG",
    );
} else await writeFile(tenantOutput, tenantSource);

const hotOutput = new URL(
  "../src/components/shell/hot-fire-assets.ts",
  import.meta.url,
);
const hotSources = await Promise.all(
  ["", "@2x", "@3x"].map(async (suffix) => {
    const bytes = await readFile(
      new URL(`../assets/markers/hot/hot${suffix}.png`, import.meta.url),
    );
    return `data:image/png;base64,${bytes.toString("base64")}`;
  }),
);
const hotSource = await format(
  `// Generated from assets/markers/hot/hot PNG density variants.\nexport const hotFireSrc: string = ${JSON.stringify(hotSources[0])};\nexport const hotFireSrcSet: string = ${JSON.stringify(hotSources.map((src, index) => `${src} ${index + 1}x`).join(", "))};\n`,
  { parser: "typescript" },
);
if (process.argv.includes("--check")) {
  if (
    (await readFile(hotOutput, "utf8")).replaceAll("\r\n", "\n") !== hotSource
  )
    throw new Error("Hot-fire source is stale");
} else await writeFile(hotOutput, hotSource);

// Platform brand artwork has one canonical DS asset for every consumer.
const platformMark = await readFile(
  new URL("../assets/brand/platform/ruyin-mark.svg", import.meta.url),
);
const platformOutput = new URL(
  "../src/components/shell/platform-brand-assets.ts",
  import.meta.url,
);
const platformSource = await format(
  '// Generated from assets/brand/platform/ruyin-mark.svg.\nexport const platformBrandMarkSrc: string = "data:image/svg+xml;base64,' +
    platformMark.toString("base64") +
    '";\n',
  { parser: "typescript" },
);
if (process.argv.includes("--check")) {
  if (
    (await readFile(platformOutput, "utf8")).replaceAll("\r\n", "\n") !==
    platformSource
  )
    throw new Error("Platform brand asset source is stale");
} else await writeFile(platformOutput, platformSource);
