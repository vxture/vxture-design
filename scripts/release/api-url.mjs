import assert from "node:assert/strict";

/** Only the release gate's fixed read-only GitHub routes are allowed. */
export function releaseApiUrl(route) {
  assert.equal(typeof route, "string");
  if (route === "")
    return new URL("https://api.github.com/repos/vxture/vxture-design");
  assert.ok(
    /^(?:\/(?:environments\/package-release|branches\/main\/protection|commits\/main)|\/commits\/[a-f0-9]{40}\/(?:pulls|check-runs)\?per_page=100|\/pulls\/[1-9][0-9]*(?:\/reviews\?per_page=100)?|\/actions\/runs\/[1-9][0-9]*)$/.test(
      route,
    ),
    "Unexpected release API route",
  );
  const [path, query] = route.split("?");
  const url = new URL("https://api.github.com/repos/vxture/vxture-design");
  url.pathname += path.split("/").map(encodeURIComponent).join("/");
  if (query) url.searchParams.set("per_page", "100");
  return url;
}
