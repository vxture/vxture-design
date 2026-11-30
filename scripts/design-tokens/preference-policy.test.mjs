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
    return shiftStep(role[4]?.steps ?? TEXT_LADDER, role[3], shift);
  };
  assert.deepEqual(
    [-1, 0, 1].map((s) => resolve("body-small", s)),
    ["xs", "xs", "sm"],
  );
  assert.deepEqual(
    [-1, 0, 1].map((s) => resolve("body-large", s)),
    ["sm", "base", "base"],
  );
  assert.deepEqual(
    [-1, 0, 1].map((s) => resolve("heading-1", s)),
    ["base", "lg", "lg"],
  );
  assert.deepEqual(
    [-1, 0, 1].map((s) => resolve("display-lg", s)),
    ["6xl", "7xl", "8xl"],
  );
});
