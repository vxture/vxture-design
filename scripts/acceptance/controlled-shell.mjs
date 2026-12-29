/**
 * Real Chromium consumer of built controlled-shell exports and generated DS styles.
 * @package vxture-design
 * @layer Shared
 * @category Acceptance
 * @author AI-Generated
 * @date 2026-12-01
 */
import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { readFile, mkdir, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { createServer } from "node:http";
import { createHash } from "node:crypto";
import { chromium } from "playwright";
import { sourceDigest } from "./foundation-source.mjs";
const root = resolve(import.meta.dirname, "../.."),
  out = resolve(root, "output/af03");
await mkdir(out, { recursive: true });
const system = createRequire(
    resolve(root, "packages/design-system/package.json"),
  ),
  preview = createRequire(
    resolve(root, "packages/design-preview/package.json"),
  );
const { build } = createRequire(system.resolve("tsup"))("esbuild"),
  postcss = preview("postcss"),
  tailwind = preview("@tailwindcss/postcss");
const result = await build({
  entryPoints: [
    resolve(root, "scripts/acceptance/controlled-shell.fixture.tsx"),
  ],
  alias: {
    "@vxture/design-system": resolve(
      root,
      "packages/design-system/dist/index.mjs",
    ),
  },
  bundle: true,
  format: "iife",
  jsx: "automatic",
  write: false,
  absWorkingDir: root,
  nodePaths: [resolve(root, "packages/design-system/node_modules")],
  define: { "process.env.NODE_ENV": '"production"' },
});
const js = result.outputFiles[0].text;
await writeFile(resolve(out, "consumer.js"), js);
const styleFile = resolve(root, "packages/design-preview/src/app/globals.css"),
  style = await readFile(styleFile, "utf8");
const css = (
  await postcss([tailwind()]).process(
    style +
      `\n@source "${resolve(root, "packages/design-system/dist").replaceAll("\\", "/")}";\n@source "${resolve(root, "scripts/acceptance/controlled-shell.fixture.tsx").replaceAll("\\", "/")}";`,
    { from: styleFile },
  )
).css;
await writeFile(resolve(out, "consumer.css"), css);
const server = createServer((req, res) => {
  if (req.url === "/app.js") {
    res.setHeader("content-type", "text/javascript");
    res.end(js);
  } else if (req.url === "/app.css") {
    res.setHeader("content-type", "text/css");
    res.end(css);
  } else {
    res.setHeader("content-type", "text/html");
    res.end(
      '<!doctype html><html><head><link rel="stylesheet" href="/app.css"></head><body><div id="root"></div><script src="/app.js"></script></body></html>',
    );
  }
});
await new Promise((r) => server.listen(0, "127.0.0.1", r));
const url = `http://127.0.0.1:${server.address().port}`,
  browser = await chromium.launch({ headless: true }),
  page = await browser.newPage();
const errors = [];
page.on("pageerror", (e) => errors.push(e.message));
const report = {
  schemaVersion: 1,
  passed: false,
  generatedAt: new Date().toISOString(),
  cases: [],
  screenshots: [],
  sourceDigest: await sourceDigest(),
  negativeControls: [],
};
try {
  await page.addInitScript(() => {
    globalThis.af03Storage = [];
    for (const key of ["getItem", "setItem"]) {
      const original = Storage.prototype[key];
      Storage.prototype[key] = function (...args) {
        globalThis.af03Storage.push([key, ...args]);
        return original.apply(this, args);
      };
    }
  });
  await page.goto(url);
  await page.getByLabel("Assistant", { exact: true }).waitFor();
  for (const width of [1440, 768, 390]) {
    await page.setViewportSize({ width, height: 1000 });
    for (const density of ["Compact", "Default", "Comfortable"]) {
      await page
        .getByRole("radiogroup", { name: "Density", exact: true })
        .getByRole("radio", { name: density, exact: true })
        .click();
      for (const font of ["Small", "Default", "Large"]) {
        const choices = page
          .getByRole("radiogroup", { name: "Font size", exact: true })
          .getByRole("radio", { name: font, exact: true });
        await choices.first().click();
        const metrics = await page.evaluate(() => ({
          overflow: document.documentElement.scrollWidth > innerWidth,
          ready: document.documentElement.hasAttribute("data-app-ready"),
          cookies: document.cookie,
          storage: globalThis.af03Storage,
          ai: document
            .querySelector('[aria-label="Assistant"]')
            .getBoundingClientRect().width,
          gap: getComputedStyle(
            document.querySelector('[aria-label="Actions"]'),
          ).gap,
        }));
        assert.equal(metrics.ai, 32);
        assert.equal(metrics.gap, "4px");
        assert.equal(metrics.ready, false);
        assert.equal(metrics.cookies, "");
        assert.deepEqual(metrics.storage, []);
        assert.equal(metrics.overflow, false);
        report.cases.push({ width, density, font });
      }
    }
    const name = `controlled-${width}.png`;
    await page.screenshot({ path: resolve(out, name), fullPage: true });
    report.screenshots.push({
      file: name,
      sha256: createHash("sha256")
        .update(await readFile(resolve(out, name)))
        .digest("hex"),
    });
  }
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.getByRole("button", { name: "Group", exact: true }).click();
  assert.equal(
    await page.getByRole("link", { name: "Overview", exact: true }).count(),
    0,
  );
  await page.getByLabel("Switch namespace", { exact: true }).click();
  assert.equal(
    await page.getByRole("link", { name: "Overview", exact: true }).count(),
    1,
  );
  await page.getByRole("textbox", { name: "Find", exact: true }).fill("query");
  await page
    .getByRole("textbox", { name: "Find", exact: true })
    .dispatchEvent("keydown", { key: "Enter", isComposing: true });
  assert.equal(await page.locator("[data-count]").textContent(), "0");
  await page.getByRole("textbox", { name: "Find", exact: true }).press("Enter");
  assert.equal(await page.locator("[data-count]").textContent(), "1");
  const bottom = await page
    .locator('[data-slot="shell-scroll-feedback"]')
    .evaluate((e) => ({
      bottom: innerHeight - e.getBoundingClientRect().bottom,
      icons: e.querySelectorAll('svg[aria-hidden="true"]').length,
      pointerEvents: getComputedStyle(e).pointerEvents,
      buttons: e.querySelectorAll("button").length,
    }));
  assert.equal(bottom.bottom, 8);
  assert.equal(bottom.icons, 1);
  assert.equal(bottom.pointerEvents, "none");
  assert.equal(bottom.buttons, 0);
  await page.getByLabel("Toggle bottom", { exact: true }).click();
  assert.equal(
    await page.locator('[data-slot="shell-scroll-feedback"]').count(),
    0,
  );
  await page.getByLabel("Toggle bottom", { exact: true }).click();
  assert.equal(
    await page.locator('[data-slot="shell-scroll-feedback"]').count(),
    1,
  );
  const wrong = await page.addStyleTag({
    content: '[aria-label="Actions"]{gap:17px!important}',
  });
  const actualGap = await page
    .getByRole("group", { name: "Actions", exact: true })
    .evaluate((e) => getComputedStyle(e).gap);
  assert.throws(() => assert.equal(actualGap, "4px"));
  await wrong.evaluate((e) => e.remove());
  report.negativeControls.push("action-gap-drift-rejected");
  const scopeTrigger = page.getByRole("button", { name: "Current scope" });
  const scope = page.getByRole("dialog", { name: "Current scope" });
  const picker = page.getByRole("dialog", { name: "Choose scope" });
  const fullName = page.getByRole("tooltip", { name: "如影智能科技有限公司" });
  for (const width of [1440, 390]) {
    await page.setViewportSize({ width, height: 1000 });
    if (width === 1440) {
      await scopeTrigger.hover();
      await fullName.waitFor();
    }
    await scopeTrigger.click();
    const name = scope.getByText("Ruyin Studio", { exact: true });
    const titleWidth = await name.evaluate((label) => ({
      available: label.clientWidth,
      content: label.scrollWidth,
    }));
    assert.ok(
      titleWidth.available >= titleWidth.content,
      `Scope name truncated at viewport ${width}: ${JSON.stringify(titleWidth)}`,
    );
    if (width === 1440) {
      await name.focus();
      await fullName.waitFor();
    }
    await scope.getByRole("button", { name: "Switch scope" }).click();
    await picker.getByRole("radio", { name: "default workspace" }).waitFor();
    if (width === 1440) {
      const groupName = picker.getByText("Ruyin Studio", { exact: true });
      await groupName.hover();
      await fullName.waitFor();
      await page.screenshot({
        path: resolve(out, "scope-short-name-tooltip.png"),
      });
      await picker.getByRole("radio", { name: "default workspace" }).hover();
      await fullName.waitFor({ state: "hidden" });
    }
    await picker.evaluate(async (panel) => {
      await Promise.all(
        panel.getAnimations().map((animation) => animation.finished),
      );
    });
    const parent = await scope.boundingBox();
    const child = await picker.boundingBox();
    assert.ok(parent && child);
    if (width === 1440) {
      assert.ok(
        Math.abs(child.y + child.height - parent.y - parent.height) <= 1,
      );
      assert.ok(Math.abs(parent.x + parent.width - child.x - 8) <= 1);
    } else {
      assert.ok(child.y >= parent.y + parent.height);
      assert.ok(child.x >= 0 && child.x + child.width <= width);
    }
    await page.keyboard.press("Escape");
    await picker.waitFor({ state: "hidden" });
    await page.keyboard.press("Escape");
    await scope.waitFor({ state: "hidden" });
  }
  assert.deepEqual(errors, []);
  report.interactions = [
    "controlled-group-and-scope-reset",
    "ime-enter",
    "viewport-feedback",
    "scope-panels-align-at-bottom-or-stack",
  ];
  report.passed = true;
} catch (error) {
  await page.screenshot({ path: resolve(out, "failure.png"), fullPage: true });
  await writeFile(resolve(out, "failure.html"), await page.content());
  throw error;
} finally {
  await browser.close();
  await new Promise((r) => server.close(r));
  await writeFile(
    resolve(out, "browser.json"),
    JSON.stringify(report, null, 2) + "\n",
  );
}
console.log(
  "AF03 controlled DS browser acceptance passed",
  report.cases.length,
);
