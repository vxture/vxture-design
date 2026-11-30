/** F00-F04 real-browser behavior, geometry and negative controls. */
import assert from "node:assert/strict";
import { sourceDigest } from "./foundation-source.mjs";
import { mkdir, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { chromium } from "playwright";

const base = process.argv[2] || "http://localhost:3060/controls";
assert.ok(["localhost", "127.0.0.1"].includes(new URL(base).hostname));
const out = resolve("output/playwright/foundations");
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
  negatives: [],
};
const save = () =>
  writeFile(
    resolve(out, "report.json"),
    JSON.stringify(report, null, 2) + "\n",
  );
const dimensions = async (locator) =>
  locator.evaluateAll((elements) =>
    elements.map((e) => {
      const r = e.getBoundingClientRect(),
        s = getComputedStyle(e),
        hit = getComputedStyle(e, "::after");
      const number = (value) => Number.parseFloat(value) || 0;
      return {
        slot: e.dataset.slot,
        size: e.dataset.size,
        width: r.width,
        height: r.height,
        font: number(s.fontSize),
        weight: number(s.fontWeight),
        line: number(s.lineHeight),
        padding: [s.paddingTop, s.paddingRight, s.paddingBottom, s.paddingLeft],
        gap: s.gap,
        minHeight: number(s.minHeight),
        hit: [
          number(hit.top),
          number(hit.right),
          number(hit.bottom),
          number(hit.left),
        ],
      };
    }),
  );
function validateChoices(choices) {
  assert.equal(choices.length, 6);
  for (const c of choices) {
    assert.equal(c.width, c.slot === "switch" ? 32 : 16);
    assert.equal(c.height, c.slot === "switch" ? 20 : 16);
    assert.deepEqual(
      c.hit,
      [-4, -4, -4, -4],
      "Hit extensions must remain bounded in every density",
    );
  }
}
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
    await page.locator("[data-foundation-extras]").waitFor();
    await page.waitForFunction(
      () =>
        document.documentElement.classList.contains("density-default") &&
        document.documentElement.classList.contains("vx-font-default"),
    );
    await page.addStyleTag({
      content:
        "*,*::before,*::after{transition:none!important;animation:none!important}",
    });
    for (const language of ["en", "zh-CN"])
      for (const density of ["compact", "default", "comfortable"])
        for (const font of ["small", "default", "large"]) {
          await page.evaluate(
            ({ language, density, font }) => {
              const root = document.documentElement;
              root.lang = language;
              for (const c of [...root.classList])
                if (/^(density-|vx-font-)/.test(c)) root.classList.remove(c);
              root.classList.add(`density-${density}`, `vx-font-${font}`);
            },
            { language, density, font },
          );
          const compound = page.locator("[data-compound-extras]");
          const compoundTargets = await dimensions(
            compound.locator(
              '[data-slot="input-group"],[data-slot="segmented-control"],[data-slot="tabs-list"],[data-slot="toggle"],[role="combobox"]',
            ),
          );
          assert.ok(
            compoundTargets.length >= 5,
            "Compound preview must render all F05 compositions",
          );
          for (const target of compoundTargets) {
            assert.ok(["default", "icon-default"].includes(target.size));
            assert.equal(target.height, 32);
          }
          const preference = await dimensions(
            compound.locator(
              '[data-slot="segmented-control"][data-variant="preference"]',
            ),
          );
          assert.equal(
            preference[0].height,
            32,
            "Preference segmented recipe remains fixed32",
          );
          const extra = page.locator("[data-foundation-extras]");
          const badges = await dimensions(
            extra.locator("[data-annotation-row] [data-slot=badge]"),
          );
          assert.deepEqual(
            badges.map((b) => b.height),
            [16, 20, 24, 20],
          );
          for (const badge of badges)
            assert.ok(
              badge.line <= badge.height,
              "Annotation text must fit every preference",
            );
          const icons = await dimensions(
            extra.locator("[data-annotation-row] > svg"),
          );
          assert.deepEqual(
            icons.map((i) => i.width),
            [16, 20],
            "Default16 and legacy md20 remain distinct",
          );
          const areas = await dimensions(extra.locator('[id^="multiline-"]'));
          assert.deepEqual(
            areas.map((a) => a.minHeight),
            [64, 80, 96],
          );
          for (const area of areas) {
            assert.ok(area.height >= area.minHeight);
            assert.equal(
              area.font,
              width < 768
                ? 16
                : area.size === "sm"
                  ? { small: 12, default: 12, large: 14 }[font]
                  : { small: 12, default: 14, large: 16 }[font],
            );
          }
          const copy = await dimensions(
            extra.locator(
              '[data-slot="field-description"],[data-slot="field-error"]',
            ),
          );
          for (const c of copy)
            assert.equal(
              c.font,
              font === "large" ? 14 : 12,
              "Auxiliary text clamps at its own three-step lower boundary",
            );
          const choices = await dimensions(
            extra.locator(
              '[data-slot="checkbox"],[data-slot="radio"],[data-slot="switch"]',
            ),
          );
          validateChoices(choices);
          const dots = await extra
            .locator('[data-slot="radio"] .size-2')
            .evaluateAll((es) =>
              es.map((e) => e.getBoundingClientRect().width),
            );
          assert.ok(
            dots.every((width) => width === 8),
            "Radio dots must not change with density",
          );
          const overlaps = await page
            .locator('[data-slot="native-select-wrapper"]')
            .evaluateAll((elements) =>
              elements.map((e) => {
                const select = e.querySelector("select"),
                  icon = e.querySelector("svg");
                const field = select.getBoundingClientRect(),
                  glyph = icon.getBoundingClientRect();
                return (
                  field.right -
                    parseFloat(getComputedStyle(select).paddingRight) >
                  glyph.left
                );
              }),
            );
          assert.ok(
            overlaps.every((o) => !o),
            "NativeSelect value area must clear the arrow, including compact density",
          );
          const row = page.locator('[data-control-row="default"]');
          const main = await dimensions(row.locator('[data-slot="button"]'));
          assert.equal(main[0].height, 32);
          assert.equal(main[1].height, 32);
          for (const action of main.slice(0, 2)) {
            assert.equal(action.weight, 500);
            assert.equal(
              parseFloat(action.padding[3]),
              { compact: 6, default: 10, comfortable: 16 }[density],
            );
            assert.equal(
              parseFloat(action.gap),
              { compact: 4, default: 8, comfortable: 10 }[density],
            );
          }
          const inputStyle = await dimensions(
            row.locator('[data-slot="input"]'),
          );
          assert.equal(inputStyle[0].weight, 400);
          for (const badge of badges) assert.equal(badge.weight, 500);
          assert.equal(
            main[0].font,
            main[1].font,
            "Primary/secondary do not change the text role",
          );
          report.cases.push({
            width,
            language,
            density,
            font,
            compoundTargets,
            preference,
            badges,
            icons,
            areas,
            copy,
            choices,
            main,
          });
        }
    const groupInvalid = page
      .getByRole("group")
      .filter({ has: page.locator('[aria-label="Invalid group"]') });
    assert.equal(await groupInvalid.getAttribute("data-size"), "default");
    assert.ok(
      await groupInvalid.evaluate((e) =>
        e.className.includes("has-[input[aria-invalid=true]]"),
      ),
    );
    const combo = page.getByRole("combobox").last();
    await combo.click();
    await page
      .getByRole("listbox")
      .getByRole("option", { name: "Two", exact: true })
      .click();
    assert.equal(await combo.getAttribute("aria-expanded"), "false");
    const disabledCompound = page.getByRole("radio", {
      name: "Blocked",
      exact: true,
    });
    assert.equal(await disabledCompound.isDisabled(), true);
    const consent = page.getByRole("checkbox", {
      name: "Consent",
      exact: true,
    });
    await consent.uncheck();
    await page.getByText("Consent", { exact: true }).click();
    assert.equal(await consent.getAttribute("data-state"), "checked");
    await consent.focus();
    await page.keyboard.press("Space");
    assert.equal(await consent.getAttribute("data-state"), "unchecked");
    const disabled = page.getByRole("checkbox", {
      name: "Unavailable consent",
    });
    assert.equal(await disabled.isDisabled(), true);
    await page
      .getByText("Unavailable consent", { exact: true })
      .click({ force: true });
    assert.equal(await disabled.getAttribute("data-state"), "unchecked");
    assert.equal(
      await page
        .getByRole("checkbox", { name: "Partial consent" })
        .getAttribute("aria-checked"),
      "mixed",
    );
    const plan = page.getByRole("radiogroup", { name: "Plan", exact: true });
    const radio = plan.getByRole("radio", { name: "One", exact: true });
    await radio.focus();
    await page.keyboard.down("ArrowDown");
    await page.waitForFunction(
      () =>
        document.querySelector("#plan-two")?.getAttribute("aria-checked") ===
        "true",
    );
    assert.equal(
      await plan
        .getByRole("radio", { name: "Two", exact: true })
        .getAttribute("aria-checked"),
      "true",
    );
    await page.keyboard.up("ArrowDown");
    const toggle = page.getByRole("switch", { name: "Notifications" });
    await toggle.focus();
    const before = await toggle.getAttribute("aria-checked");
    await page.keyboard.press("Space");
    assert.notEqual(await toggle.getAttribute("aria-checked"), before);
    const associated = page.getByRole("textbox", {
      name: "Name",
      exact: false,
    });
    assert.equal(
      await associated.getAttribute("aria-describedby"),
      "name-description name-error",
    );
    assert.equal(await associated.getAttribute("aria-invalid"), "true");
    const multiline = page.locator("#multiline-default");
    const initial = await multiline.evaluate(
      (e) => e.getBoundingClientRect().height,
    );
    await multiline.fill(
      Array(18)
        .fill("Long content grows safely without hiding input.")
        .join("\n"),
    );
    assert.ok(
      (await multiline.evaluate((e) => e.getBoundingClientRect().height)) >
        initial,
    );
    await multiline.fill("");
    // Inject the old unbounded pseudo hit region and prove the same validator rejects it.
    const broken = await page.addStyleTag({
      content: '[data-slot="checkbox"]::after{inset:-24px!important}',
    });
    const badChoices = await dimensions(
      page.locator(
        '[data-foundation-extras] [data-slot="checkbox"],[data-foundation-extras] [data-slot="radio"],[data-foundation-extras] [data-slot="switch"]',
      ),
    );
    assert.throws(() => validateChoices(badChoices));
    await broken.evaluate((e) => e.remove());
    report.negatives.push({ width, oldHitRegionRejected: true });
    await page.screenshot({
      path: resolve(out, `${width}-foundations.png`),
      fullPage: true,
    });
    assert.deepEqual(errors, []);
    await page.close();
  }
  report.status = "passed";
  console.log(
    `Foundation acceptance passed: ${report.cases.length} combinations, ${report.negatives.length} negative controls.`,
  );
} catch (e) {
  report.status = "failed";
  report.error = e.stack;
  throw e;
} finally {
  await save();
  await browser.close();
}
