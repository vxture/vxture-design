import { test } from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import {
  assertDesignProtection,
  assertDesignReviewedSource,
} from "./policy.mjs";
const policy = JSON.parse(
  await readFile(new URL("../../release-policy.json", import.meta.url), "utf8"),
);
const owner = { id: 163819449, login: "stonesmoker", type: "User" },
  sha = "a".repeat(40);
const repo = { full_name: policy.repository, default_branch: "main" },
  env = {
    name: policy.environment,
    can_admins_bypass: false,
    deployment_branch_policy: { protected_branches: true },
    protection_rules: [
      {
        type: "required_reviewers",
        prevent_self_review: false,
        reviewers: [{ type: "User", reviewer: owner }],
      },
    ],
  },
  branch = {
    required_pull_request_reviews: { required_approving_review_count: 0 },
    enforce_admins: { enabled: true },
    required_status_checks: { contexts: ["quality-gate", "preview-build"] },
  };
const pr = {
  merged: true,
  merge_commit_sha: sha,
  base: { ref: "main", repo: { full_name: policy.repository } },
  head: { sha: "b".repeat(40) },
  user: owner,
  merged_by: owner,
};
const checks = {
  total_count: 2,
  check_runs: ["quality-gate", "preview-build"].map((name, id) => ({
    id,
    name,
    head_sha: sha,
    status: "completed",
    conclusion: "success",
  })),
};
test("single maintainer may merge their own PR after CI while environment still requires their manual approval", () => {
  assertDesignProtection(repo, env, branch, policy);
  assertDesignReviewedSource(sha, pr, [], checks, policy);
});
for (const [name, change] of [
  [
    "missing environment",
    (x) => {
      x.env.protection_rules = [];
    },
  ],
  [
    "bypass",
    (x) => {
      x.env.can_admins_bypass = true;
    },
  ],
  [
    "foreign approval",
    (x) => {
      x.env.protection_rules[0].reviewers[0].reviewer.id = 2;
    },
  ],
  [
    "self review deadlock",
    (x) => {
      x.env.protection_rules[0].prevent_self_review = true;
    },
  ],
  [
    "no PR",
    (x) => {
      delete x.branch.required_pull_request_reviews;
    },
  ],
  [
    "missing CI",
    (x) => {
      x.branch.required_status_checks.contexts = [];
    },
  ],
])
  test("single maintainer rejects " + name, () => {
    const x = structuredClone({ env, branch });
    change(x);
    assert.throws(() => assertDesignProtection(repo, x.env, x.branch, policy));
  });
test("single maintainer refuses bots, foreign merges, stale/failed CI and unresolved review requests", () => {
  assert.throws(() =>
    assertDesignReviewedSource(
      sha,
      { ...pr, merged_by: { ...owner, type: "Bot" } },
      [],
      checks,
      policy,
    ),
  );
  assert.throws(() =>
    assertDesignReviewedSource(
      sha,
      { ...pr, user: { ...owner, id: 2 } },
      [],
      checks,
      policy,
    ),
  );
  assert.throws(() =>
    assertDesignReviewedSource(
      sha,
      pr,
      [{ id: 1, user: owner, state: "CHANGES_REQUESTED" }],
      checks,
      policy,
    ),
  );
  assert.throws(() =>
    assertDesignReviewedSource(
      sha,
      pr,
      [],
      {
        ...checks,
        check_runs: checks.check_runs.map((check) => ({
          ...check,
          conclusion: "skipped",
        })),
      },
      policy,
    ),
  );
});
