/** Inventory actual styles in every specimen, including the preview chrome. */
import assert from "node:assert/strict";
import { resolve } from "node:path";
import { readFile } from "node:fs/promises";
import ts from "typescript";
import {
  createAcceptanceRun,
  createAcceptancePage,
} from "./browser-harness.mjs";

const out = resolve("output/playwright/default-usage");
const { browser, fingerprint, saveReport } = await createAcceptanceRun(out);
const report = {
  status: "running",
  sourceDigest: fingerprint,
  routes: [],
  inventory: [],
};
report.exceptionApprovals = JSON.parse(
  await readFile("scripts/acceptance/default-usage-policy.json", "utf8"),
).exceptions;
try {
  const { page, errors } = await createAcceptancePage(
    browser,
    "http://localhost:3060/pattern",
    1579,
    "#c-Field",
  );
  for (const route of [
    "atom",
    "pattern",
    "controls",
    "color",
    "icon",
    "type",
  ]) {
    await page.goto(`http://localhost:3060/${route}`);
    await page.locator("main").first().waitFor();
    await page.evaluate(async () => {
      document.documentElement.className = "density-default vx-font-default";
      await document.fonts.ready;
    });
    const data = await page.evaluate(() => {
      const control = (e) => {
        const css = getComputedStyle(e),
          box = e.getBoundingClientRect();
        return {
          slot: e.dataset.slot ?? null,
          tag: e.tagName,
          label:
            e.getAttribute("aria-label") ?? e.textContent.trim().slice(0, 100),
          size: e.dataset.size ?? null,
          variant: e.dataset.variant ?? null,
          font: css.fontSize,
          lineHeight: css.lineHeight,
          height: box.height,
          gap: css.gap,
          padding: css.padding,
          classes: e.getAttribute("class"),
          specification: !!e.closest('[data-preview-purpose="specification"]'),
        };
      };
      return {
        sections: [...document.querySelectorAll('section[id^="c-"]')].map(
          (s) => ({
            id: s.id,
            uses: [
              ...s.querySelectorAll(
                "[data-size],input:not([type=hidden]),textarea,select,button",
              ),
            ].map(control),
          }),
        ),
        chrome: [
          ...document.querySelectorAll(
            'header[aria-label="预览偏好"] [data-slot="segmented-control"]',
          ),
        ].map(control),
        controls: [...document.querySelectorAll("main [data-size]")].map(
          control,
        ),
      };
    });
    report.routes.push({ route, chrome: data.chrome, controls: data.controls });
    report.inventory.push(...data.sections.map((s) => ({ route, ...s })));
  }
  const componentInventory = report.inventory.filter((s) =>
    ["atom", "pattern"].includes(s.route),
  );
  const registry = ts.createSourceFile(
    "registry.tsx",
    await readFile("packages/design-preview/src/preview/registry.tsx", "utf8"),
    ts.ScriptTarget.Latest,
    true,
    ts.ScriptKind.TSX,
  );
  const expected = [];
  function visit(node) {
    if (ts.isObjectLiteralExpression(node)) {
      const props = new Map(
        node.properties
          .filter(ts.isPropertyAssignment)
          .map((p) => [p.name.getText(registry), p.initializer]),
      );
      const name = props.get("name"),
        layer = props.get("layer");
      if (
        props.has("render") &&
        name &&
        layer &&
        ts.isStringLiteral(name) &&
        ts.isStringLiteral(layer) &&
        ["atom", "pattern"].includes(layer.text)
      )
        expected.push("c-" + name.text);
    }
    ts.forEachChild(node, visit);
  }
  visit(registry);
  assert.ok(
    expected.length > 90,
    "The registry must expose the complete component catalog",
  );
  const actual = componentInventory.map((s) => s.id);
  assert.equal(
    actual.length,
    new Set(actual).size,
    "A component specimen is measured exactly once",
  );
  assert.deepEqual(
    [...new Set(actual)].sort((a, b) => a.localeCompare(b)),
    [...new Set(expected)].sort((a, b) => a.localeCompare(b)),
    "Every registered component specimen must be measured",
  );
  const regular = report.routes
    .flatMap((r) => r.controls.map((u) => ({ route: r.route, ...u })))
    .filter((u) => !u.specification);
  // An implicit small override in a regular form control is always a defect.
  const primarySlots = new Set([
    "input",
    "native-select",
    "select-trigger",
    "input-group",
    "segmented-control",
    "toggle",
    "toggle-group",
    "tabs-list",
    "textarea",
  ]);
  const bad = regular.filter(
    (u) =>
      primarySlots.has(u.slot) &&
      u.size !== null &&
      !["default", "md", "icon-default"].includes(u.size),
  );
  report.nonDefaultPrimaryControls = bad;
  assert.deepEqual(bad, []);
  for (const sectionId of [
    "c-EditableRow",
    "c-PanelCard",
    "c-DataTable",
    "c-FileTrigger",
  ]) {
    const section = report.inventory.find((s) => s.id === sectionId);
    if (!section) throw new Error(`Missing measured specimen: ${sectionId}`);
    const buttons = section.uses.filter(
      (u) => u.slot === "button" && !u.specification && u.height > 0,
    );
    assert.ok(buttons.length > 0);
    assert.ok(
      buttons.every((u) =>
        ["default", "md", "icon-default", "icon-md"].includes(u.size),
      ),
      `${sectionId} uses default actions`,
    );
    assert.ok(
      buttons.every((u) => u.font === "14px"),
      `${sectionId} actions retain default body size`,
    );
  }
  for (const route of report.routes.filter((r) => r.route !== "controls")) {
    assert.equal(
      route.chrome.length,
      3,
      "Every preview preference axis is measured",
    );
    assert.ok(
      route.chrome.every((u) => u.size === "default" && u.height === 32),
      "Preview chrome uses default32px segments",
    );
  }
  assert.deepEqual(errors, []);
  report.status = "passed";
  console.log(
    `Default usage measured: ${report.routes.length} routes, ${report.inventory.length} specimens`,
  );
} catch (error) {
  report.status = "failed";
  report.error = String(error);
  throw error;
} finally {
  await saveReport(report);
  await browser.close();
}
