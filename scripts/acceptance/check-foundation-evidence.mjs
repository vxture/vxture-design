/** Reject absent, failed, incomplete or stale foundation evidence. */
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { sourceDigest } from "./foundation-source.mjs";

const digest = await sourceDigest();
for (const [name, count] of [
  ["controls", 18],
  ["foundations", 36],
]) {
  const report = JSON.parse(
    await readFile(`output/playwright/${name}/report.json`, "utf8"),
  );
  assert.equal(
    report.status,
    "passed",
    `${name}: missing or failed browser acceptance`,
  );
  assert.equal(report.sourceDigest, digest, `${name}: stale source evidence`);
  assert.equal(report.cases.length, count, `${name}: incomplete matrix`);
  if (name === "foundations") assert.equal(report.negatives.length, 2);
}
console.log(`Foundation evidence is complete and current: ${digest}`);
