/** Real-browser control contract. Run after building packages and starting preview. */
import assert from "node:assert/strict";
import { sourceDigest } from "./foundation-source.mjs";
import { mkdir, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { chromium } from "playwright";
const base = process.argv[2] || "http://localhost:3060/controls";
const u = new URL(base);
assert.ok(
  ["localhost", "127.0.0.1"].includes(u.hostname),
  "Acceptance uses a local preview only",
);
const out = resolve("output/playwright/controls");
await mkdir(out, { recursive: true });
const fingerprint = await sourceDigest();
await writeFile(
  resolve(out, "report.json"),
  JSON.stringify({
    status: "running",
    sourceDigest: fingerprint,
    generatedAt: new Date().toISOString(),
  }) + "\n",
);
const browser = await chromium.launch({
  channel: process.env.DS_BROWSER_CHANNEL || undefined,
});
const report = {
  status: "running",
  sourceDigest: fingerprint,
  generatedAt: new Date().toISOString(),
  browser: browser.version(),
  cases: [],
};
const checkHeight = (actual, expected, label) =>
  assert.equal(actual, expected, label);
const save = () =>
  writeFile(
    resolve(out, "report.json"),
    JSON.stringify(report, null, 2) + "\n",
  );
await save();
try {
  for (const width of [1440, 390]) {
    const page = await browser.newPage({
      viewport: { width, height: 1100 },
      reducedMotion: "reduce",
    });
    const errors = [];
    page.on("pageerror", (e) => errors.push(e.message));
    page.setDefaultNavigationTimeout(120000);
    await page.goto(base);
    await page.locator('[data-control-row="xl"]').waitFor();
    await page.waitForFunction(
      () =>
        document.documentElement.classList.contains("vx-font-default") &&
        document.documentElement.classList.contains("density-default"),
    );
    await page.addStyleTag({
      content:
        "*, *::before, *::after { transition: none !important; animation: none !important; }",
    });
    for (const density of ["compact", "default", "comfortable"])
      for (const font of ["small", "default", "large"]) {
        await page.evaluate(
          ({ density, font }) => {
            const h = document.documentElement;
            for (const c of [...h.classList])
              if (c.startsWith("density-") || c.startsWith("vx-font-"))
                h.classList.remove(c);
            h.classList.add(`density-${density}`, `vx-font-${font}`);
          },
          { density, font },
        );
        const measured = await page
          .locator("[data-control-row]")
          .evaluateAll((rows) =>
            rows.map((row) => {
              const style = (e) => {
                const s = getComputedStyle(e),
                  r = e.getBoundingClientRect();
                const textNode =
                  e.querySelector(
                    '[data-slot="input-group-input"],[role="radio"],[role="tab"]',
                  ) || e;
                const textStyle = getComputedStyle(textNode);
                return {
                  tag: e.tagName,
                  slot: e.dataset.slot || e.getAttribute("role"),
                  size: e.dataset.size,
                  height: r.height,
                  fontSize: parseFloat(s.fontSize),
                  valueFontSize: parseFloat(
                    getComputedStyle(
                      e.querySelector('[data-slot="input-group-input"]') || e,
                    ).fontSize,
                  ),
                  lineHeight: parseFloat(textStyle.lineHeight),
                  width: r.width,
                };
              };
              const targets = [
                ...row.querySelectorAll(
                  '[data-slot="button"],[data-slot="input"],[data-slot="native-select"],[data-slot="input-group"],[role="combobox"],[role="radiogroup"],[role="tablist"]',
                ),
              ].filter((e, i, es) => es.indexOf(e) === i);
              const badges = [
                ...row.querySelectorAll("[data-acceptance-badge]"),
              ];
              return {
                size: row.dataset.controlRow,
                targets: targets.map(style),
                badges: badges.map(style),
              };
            }),
          );
        const heights = { xs: 24, sm: 28, default: 32, lg: 40, xl: 48 },
          badge = { xs: 16, sm: 16, default: 20, lg: 24, xl: 32 };
        for (const row of measured) {
          assert.ok(row.targets.length >= 7);
          for (const t of row.targets) {
            checkHeight(
              t.height,
              heights[row.size],
              `${width}/${density}/${font} ${row.size} ${t.slot} target height`,
            );
            assert.ok(
              t.lineHeight <= t.height,
              `Text line clips ${JSON.stringify(t)}`,
            );
          }
          for (const b of row.badges) assert.equal(b.height, badge[row.size]);
        }
        assert.equal(
          await page.evaluate(
            () => document.documentElement.scrollWidth > innerWidth,
          ),
          false,
          "Horizontal overflow",
        );
        const mdButton = measured
          .find((r) => r.size === "default")
          .targets.find((t) => t.slot === "button");
        assert.equal(
          mdButton.fontSize,
          { small: 12, default: 14, large: 16 }[font],
          "Text preference must actually change rendered font",
        );
        const gap = await page
          .locator("[data-control-row]")
          .first()
          .evaluate((e) =>
            parseFloat(getComputedStyle(e.parentElement).rowGap),
          );
        assert.equal(
          gap,
          { compact: 16, default: 32, comfortable: 40 }[density],
          "Density must actually change layout spacing",
        );
        const values = {
          xs: [12, 12, 14],
          sm: [12, 12, 14],
          default: [12, 14, 16],
          lg: [12, 14, 16],
          xl: [14, 16, 16],
        };
        const fontIndex = ["small", "default", "large"].indexOf(font);
        for (const row of measured)
          for (const t of row.targets.filter((t) =>
            ["input", "native-select", "input-group"].includes(t.slot),
          )) {
            const preferred = values[row.size][fontIndex];
            assert.equal(
              t.valueFontSize,
              width < 768 ? Math.max(16, preferred) : preferred,
              `${width}/${density}/${font}/${row.size}/${t.slot}: input value preserves preferred text with a mobile 16px minimum`,
            );
          }
        report.cases.push({ width, density, font, measured });
        await save();
      }
    // Check keyboard and invalid/readonly semantics without submitting real data.
    const input = page.getByRole("textbox", {
      name: "Invalid input",
      exact: true,
    });
    assert.equal(await input.getAttribute("aria-invalid"), "true");
    await input.focus();
    assert.equal(
      await input.evaluate((e) => e === document.activeElement),
      true,
    );
    assert.equal(
      await page
        .getByRole("textbox", { name: "Readonly input", exact: true })
        .getAttribute("readonly"),
      "",
    );
    const row = page.locator('[data-control-row="lg"]');
    const combo = row
      .getByRole("combobox")
      .filter({ has: page.locator("svg") })
      .last();
    await combo.click();
    await page
      .getByRole("listbox")
      .getByRole("option", { name: "Two", exact: true })
      .click();
    // Prove the geometry assertion rejects a known broken rendered size.
    const target = page
      .locator('[data-control-row="default"] [data-slot="button"]')
      .first();
    await target.evaluate((e) => (e.style.height = "1px"));
    const brokenHeight = await target.evaluate(
      (e) => e.getBoundingClientRect().height,
    );
    assert.throws(() => checkHeight(brokenHeight, 32, "Known broken geometry"));
    await target.evaluate((e) => e.style.removeProperty("height"));
    await page.screenshot({
      path: resolve(out, `${width}-controls.png`),
      fullPage: true,
    });
    assert.deepEqual(errors, []);
    await page.close();
  }
  report.status = "passed";
  await save();
  console.log(
    `Controls acceptance passed (${report.cases.length} density/text/viewport combinations).`,
  );
} catch (e) {
  report.status = "failed";
  report.error = e.stack;
  await save();
  throw e;
} finally {
  await browser.close();
}
