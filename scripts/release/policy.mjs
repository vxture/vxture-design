import assert from "node:assert/strict";
export const PACKAGES = Object.freeze([
  { directory: "packages/design-tokens", name: "@vxture/design-tokens" },
  { directory: "packages/design-ui", name: "@vxture/design-ui" },
  { directory: "packages/design-system", name: "@vxture/design-system" },
]);
export function selectDesignRelease(manifests, channel, selection = "all") {
  assert.ok(["stable", "rc"].includes(channel), "Unknown DS release channel");
  assert.ok(
    ["all", "ui-system", "system"].includes(selection),
    "Unknown DS package selection",
  );
  assert.deepEqual(
    manifests.map((pkg) => pkg.name),
    PACKAGES.map((pkg) => pkg.name),
    "DS package order differs",
  );
  const start = { all: 0, "ui-system": 1, system: 2 }[selection];
  for (const pkg of manifests.slice(start)) {
    assert.ok(
      pkg.version !== "0.0.0" && !pkg.version.startsWith("0.0.0-"),
      "Bootstrap version cannot publish",
    );
    assert.notEqual(pkg.private, true, "Private package cannot publish");
    const base = "(?:0|[1-9][0-9]*)\\.(?:0|[1-9][0-9]*)\\.(?:0|[1-9][0-9]*)";
    assert.match(
      pkg.version,
      new RegExp(
        "^" + base + (channel === "rc" ? "-rc\\.(?:0|[1-9][0-9]*)" : "") + "$",
      ),
      "Version differs from DS channel",
    );
    assert.equal(pkg.publishConfig?.registry, "https://npm.pkg.github.com");
  }
  return PACKAGES.slice(start);
}
function singleMaintainer(policy) {
  const mode = policy?.approvalMode ?? "independent";
  assert.ok(
    ["independent", "single-maintainer"].includes(mode),
    "Unknown approval mode",
  );
  if (mode === "single-maintainer")
    assert.ok(
      policy.reviewerIds?.length === 1 &&
        Number.isSafeInteger(policy.reviewerIds[0]),
      "Exactly one human maintainer required",
    );
  return mode === "single-maintainer";
}
export function assertDesignProtection(
  repository,
  environment,
  branch,
  policy,
) {
  const single = singleMaintainer(policy);
  assert.equal(repository.full_name?.toLowerCase(), "vxture/vxture-design");
  assert.equal(repository.default_branch, "main");
  assert.equal(environment.name, "package-release");
  assert.equal(
    environment.can_admins_bypass,
    false,
    "Approval bypass must be disabled",
  );
  assert.equal(environment.deployment_branch_policy?.protected_branches, true);
  const review = environment.protection_rules?.find(
    (rule) => rule.type === "required_reviewers",
  );
  assert.ok(
    review && review.prevent_self_review === !single,
    "Release reviewers protection differs from approval mode",
  );
  assert.ok(
    review.reviewers?.some(
      (entry) =>
        entry.type === "User" && Number.isSafeInteger(entry.reviewer?.id),
    ),
    "Human release reviewer required",
  );
  if (single)
    assert.deepEqual(
      review.reviewers.map((entry) =>
        entry.type === "User" ? entry.reviewer?.id : null,
      ),
      policy.reviewerIds,
      "Only configured maintainer may approve release",
    );
  if (single)
    assert.equal(
      branch.required_pull_request_reviews?.required_approving_review_count,
      0,
      "Single-maintainer main requires PR with zero mandatory reviews",
    );
  else
    assert.ok(
      branch.required_pull_request_reviews?.required_approving_review_count >=
        1,
      "Independent PR review required",
    );
  assert.equal(
    branch.enforce_admins?.enabled,
    true,
    "Admin bypass must be disabled",
  );
  const checks = new Set([
    ...(branch.required_status_checks?.contexts ?? []),
    ...(branch.required_status_checks?.checks ?? []).map(
      (check) => check.context,
    ),
  ]);
  for (const name of ["quality-gate", "preview-build"])
    assert.ok(checks.has(name), "Missing required DS check: " + name);
}
export function assertDesignReviewedSource(sha, pr, reviews, checks, policy) {
  const single = singleMaintainer(policy);
  assert.match(sha, /^[a-f0-9]{40}$/);
  assert.match(pr.head?.sha ?? "", /^[a-f0-9]{40}$/);
  assert.ok(Number.isSafeInteger(pr.user?.id), "Missing PR author");
  assert.equal(pr.merged, true);
  assert.equal(pr.merge_commit_sha, sha);
  assert.equal(pr.base?.ref, "main");
  assert.equal(pr.base?.repo?.full_name?.toLowerCase(), "vxture/vxture-design");
  assert.ok(
    Array.isArray(reviews) && reviews.length < 100,
    "Incomplete review pagination",
  );
  const latest = new Map();
  for (const item of [...reviews].sort((a, b) => a.id - b.id))
    if (["APPROVED", "CHANGES_REQUESTED", "DISMISSED"].includes(item.state))
      latest.set(item.user?.id, item);
  assert.ok(
    ![...latest.values()].some((item) => item.state === "CHANGES_REQUESTED"),
    "Outstanding requested changes",
  );
  if (single) {
    for (const actor of [pr.user, pr.merged_by])
      assert.ok(
        actor?.type === "User" && actor.id === policy.reviewerIds[0],
        "PR source/merge must belong to configured human maintainer",
      );
  } else
    assert.ok(
      [...latest.values()].some(
        (item) =>
          item.state === "APPROVED" &&
          item.user?.type === "User" &&
          item.user.id !== pr.user?.id &&
          item.commit_id === pr.head?.sha &&
          Date.parse(item.submitted_at) <= Date.parse(pr.merged_at),
      ),
      "Exact PR head needs independent human approval",
    );
  assert.ok(
    checks.total_count === checks.check_runs?.length &&
      checks.total_count <= 100,
    "Incomplete check pagination",
  );
  for (const name of ["quality-gate", "preview-build"]) {
    const check = checks.check_runs
      .filter((item) => item.name === name)
      .sort((a, b) => b.id - a.id)[0];
    assert.ok(
      check?.head_sha === sha &&
        check.status === "completed" &&
        check.conclusion === "success",
      "Current DS check did not pass: " + name,
    );
  }
}
