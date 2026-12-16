import { test } from "node:test";
import assert from "node:assert/strict";
import { releaseApiUrl } from "./api-url.mjs";
test("release URL gate preserves exact read-only routes and rejects traversal or origin changes", () => {
  assert.equal(
    releaseApiUrl("/commits/" + "a".repeat(40) + "/pulls?per_page=100").href,
    "https://api.github.com/repos/vxture/vxture-design/commits/" +
      "a".repeat(40) +
      "/pulls?per_page=100",
  );
  assert.equal(
    releaseApiUrl("/pulls/165/reviews?per_page=100").origin,
    "https://api.github.com",
  );
  for (const route of [
    "//example.com",
    "https://example.com",
    "/pulls/../secrets",
    "/pulls/%2e%2e",
    "/pulls/165?per_page=1000",
    "/actions/runs/0",
    "/pulls/1#fragment",
    "/pulls/1\n",
    "/pulls/1/../../secrets",
  ])
    assert.throws(() => releaseApiUrl(route));
});
