import { test } from "node:test";
import assert from "node:assert/strict";
import { shiftStep } from "./preference-policy.mjs";

test("preferences clamp only at the declared family's real boundaries", () => {
  const three = ["sm", "default", "lg"];
  const five = ["xs", "sm", "default", "lg", "xl"];
  assert.deepEqual(
    three.map((s) => shiftStep(three, s, -1)),
    ["sm", "sm", "default"],
  );
  assert.deepEqual(
    three.map((s) => shiftStep(three, s, 1)),
    ["default", "lg", "lg"],
  );
  assert.deepEqual(
    five.map((s) => shiftStep(five, s, -1)),
    ["xs", "xs", "sm", "default", "lg"],
  );
  assert.deepEqual(
    five.map((s) => shiftStep(five, s, 1)),
    ["sm", "default", "lg", "xl", "xl"],
  );
  for (const scale of [three, five, ["short", "normal", "long", "extra"]])
    assert.deepEqual(
      scale.map((s) => shiftStep(scale, s)),
      scale,
    );
});
test("invalid scales, undeclared defaults and arbitrary offsets fail", () => {
  for (const scale of [[], ["sm", "sm"], null])
    assert.throws(() => shiftStep(scale, "sm"));
  assert.throws(() => shiftStep(["sm", "default", "lg"], "xs"));
  assert.throws(() => shiftStep(["sm", "default", "lg"], "default", 2));
});

test("real typography families declare their own boundaries instead of sharing a global three-step clamp", async () => {
  const { TYPE_ROLES, TEXT_LADDER } = await import("./typography-policy.mjs");
  const resolve = (name, shift) => {
    const role = TYPE_ROLES.find((role) => role[0] === name);
    return (
      role[4]?.modes?.[shift + 1] ??
      shiftStep(role[4]?.steps ?? TEXT_LADDER, role[3], shift)
    );
  };
  assert.deepEqual(
    [-1, 0, 1].map((s) => resolve("body-sm", s)),
    ["xs", "xs", "sm"],
  );
  assert.deepEqual(
    [-1, 0, 1].map((s) => resolve("body-lg", s)),
    ["sm", "base", "lg"],
  );
  assert.deepEqual(
    [-1, 0, 1].map((s) => resolve("heading-default", s)),
    ["base", "lg", "xl"],
  );
  assert.deepEqual(
    [-1, 0, 1].map((s) => resolve("display-lg", s)),
    ["5xl", "6xl", "7xl"],
  );
});

test("approved heading/title/body sizes, line heights and families stay coherent", async () => {
  const { TYPE_ROLES, TYPE_ALIASES } = await import("./typography-policy.mjs");
  const role = (n) => TYPE_ROLES.find((r) => r[0] === n);
  assert.deepEqual(
    ["sm", "default", "lg", "xl"].map((s) => role("heading-" + s)[3]),
    ["base", "lg", "xl", "2xl"],
  );
  for (const size of ["sm", "default", "lg"]) {
    const title = role("title-" + size),
      body = role("body-" + size);
    assert.equal(title[1], "sans");
    assert.equal(body[1], "sans");
    assert.equal(title[2], "semibold");
    assert.equal(body[2], "normal");
  }
  assert.deepEqual(
    ["sm", "default", "lg"].map((s) => role("title-" + s)[3]),
    ["sm", "base", "lg"],
  );
  assert.deepEqual(role("title-default")[4], {
    modes: ["sm", "base", "lg"],
    lineHeights: [22, 24, 26],
  });
  assert.equal(role("heading-default")[1], role("title-default")[1]);
  assert.equal(TYPE_ALIASES.label, "label-default");
});
