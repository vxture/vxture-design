import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { releaseApiUrl } from "./api-url.mjs";
import {
  assertDesignProtection,
  assertDesignReviewedSource,
} from "./policy.mjs";
assert.equal(
  process.env.GITHUB_ACTIONS,
  "true",
  "Release only runs in GitHub Actions",
);
assert.equal(process.env.GITHUB_EVENT_NAME, "workflow_dispatch");
assert.equal(process.env.GITHUB_REF, "refs/heads/main");
assert.equal(
  process.env.GITHUB_REPOSITORY?.toLowerCase(),
  "vxture/vxture-design",
);
assert.match(process.env.GITHUB_SHA ?? "", /^[a-f0-9]{40}$/);
assert.ok(
  process.env.GH_TOKEN,
  "Configure the repository-scoped DS_RELEASE_AUDIT_TOKEN with Administration, Actions, Contents and Pull requests read access; the default workflow token cannot read branch protection",
);
const checksToken = process.env.DS_CHECKS_TOKEN;
assert.ok(checksToken, "The workflow token requires checks: read");

async function get(path, token = process.env.GH_TOKEN) {
  const response = await fetch(releaseApiUrl(path), {
    headers: {
      authorization: "Bearer " + token,
      accept: "application/vnd.github+json",
    },
    redirect: "error",
    signal: AbortSignal.timeout(15000),
  });
  assert.ok(
    response.ok,
    "Cannot verify DS publication protection for " +
      path +
      ": HTTP " +
      response.status,
  );
  return response.json();
}
const [repository, environment, branch, main] = await Promise.all([
  get(""),
  get("/environments/package-release"),
  get("/branches/main/protection"),
  get("/commits/main"),
]);
const policy = JSON.parse(
  await readFile(new URL("../../release-policy.json", import.meta.url), "utf8"),
);
assertDesignProtection(repository, environment, branch, policy);
assert.equal(main.sha, process.env.GITHUB_SHA, "Main moved");
const pulls = await get("/commits/" + main.sha + "/pulls?per_page=100");
assert.ok(Array.isArray(pulls) && pulls.length < 100);
const matches = pulls.filter(
  (pr) => pr.merge_commit_sha === main.sha && pr.base?.ref === "main",
);
assert.equal(matches.length, 1);
const pr = await get("/pulls/" + matches[0].number);
assertDesignReviewedSource(
  main.sha,
  pr,
  await get("/pulls/" + pr.number + "/reviews?per_page=100"),
  await get("/commits/" + main.sha + "/check-runs?per_page=100", checksToken),
  policy,
);
if (process.env.DS_RELEASE_PUBLISH === "true") {
  assert.match(
    process.env.DS_DRY_RUN_ID ?? "",
    /^[1-9][0-9]*$/,
    "Successful same-SHA dry-run is required",
  );
  const run = await get("/actions/runs/" + process.env.DS_DRY_RUN_ID);
  assert.equal(run.path, ".github/workflows/publish-design-system.yml");
  assert.equal(run.event, "workflow_dispatch");
  assert.equal(run.head_sha, main.sha);
  assert.equal(run.head_branch, "main");
  assert.equal(
    run.head_repository?.full_name?.toLowerCase(),
    "vxture/vxture-design",
  );
  assert.equal(run.status, "completed");
  assert.equal(run.conclusion, "success");
}
console.log(
  "Exact DS main, current CI and configured human approval protections verified; no publication.",
);
