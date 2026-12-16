import assert from "node:assert/strict";
import { readFile, mkdir, writeFile, realpath } from "node:fs/promises";
import { execFileSync } from "node:child_process";
import { existsSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { PACKAGES, selectDesignRelease } from "./policy.mjs";
import { digest, verifyDesignArtifacts } from "./artifacts.mjs";
const root = resolve(import.meta.dirname, "../.."),
  output = resolve(root, "output/release");
const channel = process.env.DS_RELEASE_CHANNEL ?? "rc",
  selection = process.env.DS_RELEASE_PACKAGES ?? "all";
// Use OS-owned tool paths, never resolve release commands through PATH.
const git =
  process.platform === "win32"
    ? [
        "C:/Program Files/Git/cmd/git.exe",
        "D:/Program Files/Git/cmd/git.exe",
      ].find(existsSync)
    : "/usr/bin/git";
assert.ok(git, "Git must be installed in a trusted system tool directory");
const tar =
  process.platform === "win32" ? "C:/Windows/System32/tar.exe" : "/usr/bin/tar";
const npmCli = resolve(
  dirname(process.execPath),
  process.platform === "win32"
    ? "node_modules/npm/bin/npm-cli.js"
    : "../lib/node_modules/npm/bin/npm-cli.js",
);
const manifests = await Promise.all(
  PACKAGES.map((item) =>
    readFile(resolve(root, item.directory, "package.json"), "utf8").then(
      JSON.parse,
    ),
  ),
);
const selected = selectDesignRelease(manifests, channel, selection);
const sourceSha = execFileSync(git, ["rev-parse", "HEAD"], {
  cwd: root,
  encoding: "utf8",
}).trim();
assert.equal(
  execFileSync(git, ["status", "--porcelain", "--untracked-files=normal"], {
    cwd: root,
    encoding: "utf8",
  }).trim(),
  "",
  "DS release requires clean source",
);
assert.equal(
  process.env.GITHUB_SHA,
  sourceSha,
  "Exact reviewed source required",
);
async function archive(file) {
  const path = resolve(output, file);
  assert.equal(dirname(await realpath(path)), await realpath(output));
  const entries = execFileSync(tar, ["-tf", path], { encoding: "utf8" })
    .split(/\r?\n/)
    .filter(Boolean);
  assert.ok(
    entries.some((entry) => entry.startsWith("package/dist/")) &&
      entries.every(
        (entry) =>
          entry.startsWith("package/") &&
          !entry.split("/").includes("..") &&
          !entry.includes("\\") &&
          !/(?:^|\/)(?:\.env(?:\.|$)|node_modules(?:\/|$))/.test(entry),
      ),
    "Unsafe DS archive",
  );
  return {
    bytes: await readFile(path),
    manifest: JSON.parse(
      execFileSync(tar, ["-xOf", path, "package/package.json"], {
        encoding: "utf8",
      }),
    ),
  };
}
if (process.argv.includes("--publish")) {
  assert.equal(
    process.env.GITHUB_ACTIONS,
    "true",
    "Local DS publication is prohibited",
  );
  assert.equal(process.env.GITHUB_REF, "refs/heads/main");
  assert.equal(
    process.env.GITHUB_REPOSITORY?.toLowerCase(),
    "vxture/vxture-design",
  );
  const record = JSON.parse(
    await readFile(resolve(output, "manifest.json"), "utf8"),
  );
  await verifyDesignArtifacts(record, {
    manifests,
    sourceSha,
    channel,
    selection,
    readArchive: archive,
  });
  // Validate the entire set before the first write. Existing immutable versions fail, never skip.
  for (const item of record.artifacts) {
    let missing = false;
    try {
      execFileSync(
        process.execPath,
        [
          npmCli,
          "view",
          item.name + "@" + item.version,
          "version",
          "--json",
          "--registry=https://npm.pkg.github.com",
        ],
        { encoding: "utf8", stdio: "pipe" },
      );
    } catch (error) {
      try {
        missing = JSON.parse(String(error.stdout)).error?.code === "E404";
      } catch {
        /* Authentication/network errors are not absence. */
      }
    }
    assert.ok(
      missing,
      "DS version exists or registry lookup failed; publication blocked",
    );
  }
  for (const item of record.artifacts)
    execFileSync(
      process.execPath,
      [
        npmCli,
        "publish",
        resolve(output, item.file),
        "--ignore-scripts",
        "--registry=https://npm.pkg.github.com",
        "--tag",
        channel === "rc" ? "rc" : "latest",
      ],
      { stdio: "inherit" },
    );
} else {
  assert.ok(
    process.env.npm_execpath &&
      /pnpm\.(?:c?js)$/.test(process.env.npm_execpath),
    "Use pinned pnpm release:prepare",
  );
  await mkdir(output, { recursive: true });
  const artifacts = [];
  for (const item of selected) {
    const file = item.name.split("/")[1] + ".tgz";
    execFileSync(
      process.execPath,
      [
        process.env.npm_execpath,
        "--config.ignore-scripts=true",
        "pack",
        "--out",
        resolve(output, file),
      ],
      { cwd: resolve(root, item.directory), stdio: "pipe" },
    );
    artifacts.push({
      name: item.name,
      version: manifests.find((pkg) => pkg.name === item.name).version,
      file,
      sha256: digest((await archive(file)).bytes),
    });
  }
  const record = { schemaVersion: 1, sourceSha, channel, selection, artifacts };
  await verifyDesignArtifacts(record, {
    manifests,
    sourceSha,
    channel,
    selection,
    readArchive: archive,
  });
  await writeFile(
    resolve(output, "manifest.json"),
    JSON.stringify(record, null, 2) + "\n",
  );
  console.log("Immutable DS artifacts prepared; no package published.");
}
