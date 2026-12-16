import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
const root = fileURLToPath(new URL("../", import.meta.url));
for (const script of [
  "packages/design-ui/scripts/generate-default-avatar.mjs",
  "packages/design-system/scripts/generate-shared-assets.mjs",
  "scripts/catalog-assets.mjs",
]) {
  const result = spawnSync(process.execPath, [script], {
    cwd: root,
    stdio: "inherit",
    windowsHide: true,
  });
  if (result.status !== 0) process.exit(result.status ?? 1);
}
