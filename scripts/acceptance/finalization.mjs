/** Release-candidate audit. Automated WCAG checks do not replace human review. */
import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { resolve } from "node:path";
import {
  createAcceptanceRun,
  createAcceptancePage,
} from "./browser-harness.mjs";

const require = createRequire(import.meta.url);
const out = resolve("output/playwright/finalization");
const { browser, fingerprint, saveReport } = await createAcceptanceRun(out);
const report = {
  status: "running",
  sourceDigest: fingerprint,
  cases: [],
  snapshots: [],
};
const tags = ["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"];

async function audit(page, context) {
  // Theme colors transition. Never measure an intermediate light/dark palette.
  await page.evaluate(async () => {
    await document.fonts.ready;
    await Promise.all(
      document
        .getAnimations()
        .filter((a) =>
          Number.isFinite(a.effect?.getComputedTiming().iterations),
        )
        .map((a) => a.finished.catch(() => {})),
    );
  });
  const result = await page.evaluate(
    async (tags) =>
      window.axe.run(document, { runOnly: { type: "tag", values: tags } }),
    tags,
  );
  const entry = {
    ...context,
    status: result.violations.length ? "failed" : "passed",
    passes: result.passes.length,
    violations: result.violations,
    incomplete: result.incomplete,
  };
  report.cases.push(entry);
  await saveReport(report);
  assert.deepEqual(
    result.violations.map((v) => ({
      id: v.id,
      nodes: v.nodes.map((n) => n.target),
    })),
    [],
    JSON.stringify(context),
  );
}

try {
  const { page, errors } = await createAcceptancePage(
    browser,
    "http://localhost:3060/atom",
    1579,
    "#c-Calendar",
  );
  for (const route of ["atom", "pattern"]) {
    await page.goto(`http://localhost:3060/${route}`);
    await page.locator("section[id^=c-]").first().waitFor();
    // SSR presence is not proof that all interactive primitives have hydrated.
    if (route === "atom") {
      await page.getByRole("checkbox", { name: "未选中", exact: true }).click();
      await page.waitForFunction(
        () => document.querySelector("#r-cb2")?.checked,
      );
    } else {
      await page
        .locator("#c-Toast")
        .getByRole("button", { name: "info", exact: true })
        .click();
      const toast = page.locator('[data-slot="toast"]').last();
      await toast.waitFor();
      await toast.locator('[data-slot="notification-close"]').click();
      await toast.waitFor({ state: "hidden" });
      await page.waitForFunction(() =>
        [...document.querySelectorAll('[data-slot="resizable-handle"]')].every(
          (e) => e.hasAttribute("aria-valuenow"),
        ),
      );
    }
    await page.addScriptTag({ path: require.resolve("axe-core/axe.min.js") });
    for (const width of [390, 853, 1579]) {
      await page.setViewportSize({ width, height: 893 });
      for (const theme of ["light", "dark"]) {
        await page.evaluate((theme) => {
          document.documentElement.classList.toggle("dark", theme === "dark");
        }, theme);
        await audit(page, { route, width, theme });
        if (width === 1579) {
          for (const section of await page.locator('section[id^="c-"]').all()) {
            const id = await section.getAttribute("id");
            const name = `${theme}-${id}.png`;
            await section.screenshot({
              path: resolve(out, name),
              animations: "disabled",
            });
            report.snapshots.push({ route, theme, id, file: name });
          }
        }
      }
    }
  }
  // Prove the scanner is active and checks names, without weakening production rules.
  await page.evaluate(() => {
    const b = document.createElement("button");
    b.id = "audit-negative-control";
    document.body.append(b);
  });
  const negative = await page.evaluate(async () =>
    window.axe.run(document.querySelector("#audit-negative-control"), {
      runOnly: { type: "rule", values: ["button-name"] },
    }),
  );
  assert.equal(negative.violations[0]?.id, "button-name");
  await page.locator("#audit-negative-control").evaluate((e) => e.remove());
  report.negativeControl = "unnamed button detected";

  await page.setViewportSize({ width: 1579, height: 893 });
  await page.locator("#c-Command button").first().click();
  await page.getByRole("dialog").waitFor();
  await audit(page, { surface: "Command dialog", theme: "dark", width: 1579 });
  const input = page.locator("[cmdk-input]");
  await page.waitForFunction(() =>
    document.activeElement?.hasAttribute("cmdk-input"),
  );
  assert.equal(await input.evaluate((e) => e === document.activeElement), true);
  const commandSizes = await page
    .locator("[cmdk-input],[cmdk-item]")
    .evaluateAll((els) => els.map((e) => getComputedStyle(e).fontSize));
  assert.ok(commandSizes.every((size) => size === "14px"));
  await input.press("ArrowDown");
  assert.ok(await input.getAttribute("aria-activedescendant"));
  await page.screenshot({ path: resolve(out, "command-dark.png") });
  await input.press("Escape");
  await page.getByRole("dialog").waitFor({ state: "hidden" });

  await page.locator("#c-Drawer button").first().click();
  await page.getByRole("dialog").waitFor();
  await audit(page, { surface: "Drawer", theme: "dark", width: 1579 });
  await page.keyboard.press("Escape");
  await page.getByRole("dialog").waitFor({ state: "hidden" });
  assert.deepEqual(errors, []);
  report.status = "passed";
  console.log(
    `Finalization: ${report.cases.length} WCAG page/surface checks passed`,
  );
} catch (error) {
  report.status = "failed";
  report.error = String(error);
  throw error;
} finally {
  await saveReport(report);
  await browser.close();
}
