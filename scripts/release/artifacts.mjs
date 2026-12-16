import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { selectDesignRelease } from "./policy.mjs";
export const digest = (bytes) =>
  createHash("sha256").update(bytes).digest("hex");
export async function verifyDesignArtifacts(
  record,
  { manifests, sourceSha, channel, selection, readArchive },
) {
  const selected = selectDesignRelease(manifests, channel, selection);
  assert.equal(record.schemaVersion, 1);
  assert.equal(record.sourceSha, sourceSha);
  assert.equal(record.channel, channel);
  assert.equal(record.selection, selection);
  assert.deepEqual(
    record.artifacts?.map((item) => item.name),
    selected.map((item) => item.name),
  );
  const files = new Set();
  for (const item of record.artifacts) {
    assert.match(item.file, /^[a-z0-9][a-zA-Z0-9._-]*\.tgz$/);
    assert.ok(!files.has(item.file));
    files.add(item.file);
    assert.match(item.sha256, /^[a-f0-9]{64}$/);
    const source = manifests.find((pkg) => pkg.name === item.name),
      archive = await readArchive(item.file);
    assert.equal(item.version, source.version);
    assert.equal(digest(archive.bytes), item.sha256, "DS artifact changed");
    const packed = archive.manifest;
    assert.equal(packed.name, source.name);
    assert.equal(packed.version, source.version);
    assert.equal(packed.private, source.private);
    assert.deepEqual(packed.exports, source.exports);
    assert.deepEqual(packed.peerDependencies, source.peerDependencies);
    const expected = Object.fromEntries(
      Object.entries(source.dependencies ?? {}).map(([name, version]) => {
        const internal = manifests.find((pkg) => pkg.name === name);
        if (internal && version.startsWith("workspace:"))
          return [
            name,
            (version === "workspace:^" ? "^" : "") + internal.version,
          ];
        return [name, version];
      }),
    );
    assert.deepEqual(
      packed.dependencies ?? {},
      expected,
      "DS packed dependency differs",
    );
    assert.ok(
      Object.values(packed.dependencies ?? {}).every(
        (version) => !/^(?:file|link|workspace):/.test(version),
      ),
      "Unresolved DS dependency",
    );
  }
}
