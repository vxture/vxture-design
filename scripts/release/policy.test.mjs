import assert from "node:assert/strict";
import { test } from "node:test";
import {
  PACKAGES,
  selectDesignRelease,
  assertDesignProtection,
  assertDesignReviewedSource,
} from "./policy.mjs";
import { verifyDesignArtifacts, digest } from "./artifacts.mjs";
const manifests = PACKAGES.map((item) => ({
  name: item.name,
  version: "18.0.0-rc.0",
  private: false,
  publishConfig: { registry: "https://npm.pkg.github.com" },
  exports: { ".": "./dist/index.js" },
}));
test("DS selection preserves order and rejects prerelease-to-latest and stable-to-rc", () => {
  assert.equal(selectDesignRelease(manifests, "rc").length, 3);
  assert.equal(selectDesignRelease(manifests, "rc", "ui-system").length, 2);
  assert.throws(() => selectDesignRelease(manifests, "stable"));
  assert.throws(() =>
    selectDesignRelease(
      manifests.map((pkg) => ({ ...pkg, version: "18.0.0" })),
      "rc",
    ),
  );
  assert.throws(() => selectDesignRelease(manifests, "rc", "tokens-only"));
});
test("DS cannot publish with unprotected main, missing human approval or bypass", () => {
  const repo = { full_name: "vxture/vxture-design", default_branch: "main" },
    env = {
      name: "package-release",
      can_admins_bypass: false,
      deployment_branch_policy: { protected_branches: true },
      protection_rules: [
        {
          type: "required_reviewers",
          prevent_self_review: true,
          reviewers: [{ type: "User", reviewer: { id: 2 } }],
        },
      ],
    },
    branch = {
      required_pull_request_reviews: { required_approving_review_count: 1 },
      enforce_admins: { enabled: true },
      required_status_checks: { contexts: ["quality-gate", "preview-build"] },
    };
  assertDesignProtection(repo, env, branch);
  assert.throws(() =>
    assertDesignProtection(repo, { ...env, protection_rules: [] }, branch),
  );
  assert.throws(() => assertDesignProtection(repo, env, {}));
  assert.throws(() =>
    assertDesignProtection(repo, { ...env, can_admins_bypass: true }, branch),
  );
});
test("DS exact head, independent review and current complete CI required", () => {
  const sha = "a".repeat(40),
    head = "b".repeat(40),
    pr = {
      merged: true,
      merge_commit_sha: sha,
      base: { ref: "main", repo: { full_name: "vxture/vxture-design" } },
      user: { id: 1 },
      head: { sha: head },
      merged_at: "2026-12-16T02:00:00Z",
    };
  const review = {
    id: 1,
    state: "APPROVED",
    user: { id: 2, type: "User" },
    commit_id: head,
    submitted_at: "2026-12-16T01:00:00Z",
  };
  const checks = {
    total_count: 2,
    check_runs: ["quality-gate", "preview-build"].map((name, id) => ({
      name,
      id,
      head_sha: sha,
      status: "completed",
      conclusion: "success",
    })),
  };
  assertDesignReviewedSource(sha, pr, [review], checks);
  assert.throws(() =>
    assertDesignReviewedSource(sha, pr, [{ ...review, user: pr.user }], checks),
  );
  assert.throws(() =>
    assertDesignReviewedSource(
      sha,
      pr,
      [{ ...review, commit_id: sha }],
      checks,
    ),
  );
  assert.throws(() =>
    assertDesignReviewedSource(sha, pr, [review], {
      ...checks,
      total_count: 101,
    }),
  );
});
test("all immutable DS artifacts validated before publication; mixed channels and modified payloads fail", async () => {
  const record = {
    schemaVersion: 1,
    channel: "rc",
    selection: "all",
    sourceSha: "a".repeat(40),
    artifacts: manifests.map((pkg) => ({
      name: pkg.name,
      version: pkg.version,
      file: pkg.name.split("/")[1] + ".tgz",
      sha256: digest(pkg.name),
    })),
  };
  const options = {
    manifests,
    sourceSha: record.sourceSha,
    channel: "rc",
    selection: "all",
    readArchive: async (file) => {
      const pkg = manifests.find((pkg) =>
        file.startsWith(pkg.name.split("/")[1] + "."),
      );
      return { bytes: Buffer.from(pkg.name), manifest: pkg };
    },
  };
  await verifyDesignArtifacts(record, options);
  for (const mutate of [
    (r) => {
      r.channel = "stable";
    },
    (r) => {
      r.artifacts[0].file = "../bad.tgz";
    },
    (r) => {
      r.artifacts.pop();
    },
    (r) => {
      r.artifacts[0].sha256 = "b".repeat(64);
    },
    (r) => {
      r.sourceSha = "c".repeat(40);
    },
  ]) {
    const value = structuredClone(record);
    mutate(value);
    await assert.rejects(verifyDesignArtifacts(value, options));
  }
});
