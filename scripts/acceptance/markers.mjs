/** Verify circular text badges and full-bleed image markers in the actual portal. */
import assert from "node:assert/strict";
import { resolve } from "node:path";
import {
  createAcceptanceRun,
  createAcceptancePage,
} from "./browser-harness.mjs";
const out = resolve("output/playwright/markers");
const { browser, fingerprint, saveReport } = await createAcceptanceRun(out);
const report = { status: "running", sourceDigest: fingerprint, cases: [] };
try {
  const { page, errors } = await createAcceptancePage(
    browser,
    "http://localhost:3060/atom",
    390,
    "#c-Avatar",
  );
  for (const width of [390, 1440]) {
    await page.setViewportSize({ width, height: 893 });
    for (const font of ["small", "default", "large"]) {
      await page.evaluate((font) => {
        document.documentElement.classList.remove(
          "vx-font-small",
          "vx-font-default",
          "vx-font-large",
        );
        document.documentElement.classList.add(`vx-font-${font}`);
      }, font);
      await page.waitForFunction(
        () =>
          [
            ...document.querySelectorAll(
              '[data-slot="marker-image-example"] img',
            ),
          ].length === 3 &&
          [
            ...document.querySelectorAll(
              '[data-slot="marker-image-example"] img',
            ),
          ].every((img) => img.complete && img.naturalWidth > 0),
      );
      const measurements = await page.evaluate(() => {
        const rect = (e) => {
          const r = e.getBoundingClientRect();
          return { x: r.x, y: r.y, w: r.width, h: r.height };
        };
        return {
          circles: [
            ...document.querySelectorAll('#c-Badge [data-shape="circle"]'),
          ].map((e) => ({ ...rect(e), padding: getComputedStyle(e).padding })),
          images: [
            ...document.querySelectorAll('[data-slot="marker-image-example"]'),
          ].map((e) => ({
            root: rect(e),
            image: rect(e.querySelector("img")),
            fit: getComputedStyle(e.querySelector("img")).objectFit,
            padding: getComputedStyle(e).padding,
          })),
          removed: Boolean(document.querySelector("#c-LevelMarker")),
        };
      });
      assert.equal(measurements.removed, false);
      assert.equal(measurements.circles.length, 4);
      for (const c of measurements.circles) {
        assert.ok(Math.abs(c.w - c.h) < 0.1);
        assert.equal(c.padding, "0px");
      }
      for (const m of measurements.images) {
        assert.deepEqual(m.root, m.image);
        assert.equal(m.fit, "cover");
        assert.equal(m.padding, "0px");
      }
      report.cases.push({ width, font, measurements });
    }
  }
  assert.deepEqual(errors, []);
  await page
    .locator("#c-Avatar")
    .screenshot({ path: resolve(out, "avatar-images.png") });
  await page
    .locator("#c-Badge")
    .screenshot({ path: resolve(out, "badge-circle.png") });
  report.status = "passed";
} catch (e) {
  report.status = "failed";
  report.error = String(e);
  throw e;
} finally {
  await saveReport(report);
  await browser.close();
}
