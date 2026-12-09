/** One canonical AI avatar; regenerate the portable source at every package build. */
import { readFile, writeFile } from "node:fs/promises";
import process from "node:process";
import { URL } from "node:url";
import { format } from "prettier";
const asset = new URL("../assets/icons/ai-agent.png", import.meta.url);
const output = new URL(
  "../src/components/shell/agent-assets.ts",
  import.meta.url,
);
const bytes = await readFile(asset);
const source = await format(
  `// Generated from assets/icons/ai-agent.png; do not copy or edit the data URL.\nexport const agentStaticSrc: string = "data:image/png;base64,${bytes.toString("base64")}";\n`,
  { parser: "typescript" },
);
if (process.argv.includes("--check")) {
  if ((await readFile(output, "utf8")).replaceAll("\r\n", "\n") !== source)
    throw new Error(
      "Agent avatar source is stale; regenerate from the canonical asset",
    );
} else await writeFile(output, source);
