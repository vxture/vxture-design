/** Cross-page role audit: inventory every specimen; enforce shared primary roles. */
import assert from "node:assert/strict";
import { resolve } from "node:path";
import {
  createAcceptanceRun,
  createAcceptancePage,
} from "./browser-harness.mjs";
const out = resolve("output/playwright/systematic-closeout");
const { browser, fingerprint, saveReport } = await createAcceptanceRun(out);
const report = {
  status: "running",
  sourceDigest: fingerprint,
  cases: [],
  inventory: {},
  approvedExceptions: ["E01 specification matrices", "E03 embedded actions"],
  defaultRoles: [
    "component-owned typography and geometry; no caller overrides",
  ],
};
try {
  const { page, errors } = await createAcceptancePage(
    browser,
    "http://localhost:3060/pattern",
    1579,
    "#c-Field",
  );
  for (const route of ["atom", "pattern"]) {
    await page.goto(`http://localhost:3060/${route}`);
    report.inventory[route] = await page
      .locator('section[id^="c-"]')
      .evaluateAll((sections) =>
        sections.map((section) => ({
          id: section.id,
          roles: [
            ...section.querySelectorAll(
              "[data-slot],input,select,textarea,button,th,td,h3",
            ),
          ].map((e) => ({
            slot: e.getAttribute("data-slot") ?? e.tagName.toLowerCase(),
            font: getComputedStyle(e).fontSize,
            line: getComputedStyle(e).lineHeight,
            weight: getComputedStyle(e).fontWeight,
          })),
          textRoles: [
            ...new Set(
              [...section.querySelectorAll('[class*="text-"]')].flatMap((e) =>
                [...e.classList].filter((c) =>
                  /^text-(body|title|heading|label|code|display)/.test(c),
                ),
              ),
            ),
          ],
        })),
      );
  }
  assert.ok(
    report.inventory.atom.length > 20 && report.inventory.pattern.length > 40,
    "Both full specimen pages are inventoried",
  );
  // Prove hydration finished before applying synthetic preference classes.
  await page
    .locator("#c-Toast")
    .getByRole("button", { name: "info", exact: true })
    .click();
  const readyToast = page.locator('[data-slot="toast"]').last();
  await readyToast.waitFor();
  await readyToast.locator('[data-slot="notification-close"]').click();
  await readyToast.waitFor({ state: "hidden" });
  for (const width of [390, 853, 1868])
    for (const density of ["compact", "default", "comfortable"])
      for (const font of ["small", "default", "large"]) {
        await page.setViewportSize({ width, height: 893 });
        await page.evaluate(
          ({ density, font }) => {
            document.documentElement.className = `vx-font-${font} density-${density}`;
          },
          { density, font },
        );
        await page.evaluate(async () => {
          await document.fonts.ready;
          await new Promise((r) =>
            requestAnimationFrame(() => requestAnimationFrame(r)),
          );
        });
        await page.evaluate(async () => {
          await Promise.all(
            document
              .getAnimations()
              .filter(
                (a) =>
                  a.playState !== "finished" &&
                  a.effect?.getTiming().iterations !== Infinity,
              )
              .map((a) => a.finished.catch(() => {})),
          );
        });
        const result = { width, density, font, status: "running" };
        report.cases.push(result);
        const typography = await page.evaluate(() => {
          const probe = document.createElement("span");
          probe.className = "text-body-default";
          probe.textContent = "Body";
          document.body.append(probe);
          const body = parseFloat(getComputedStyle(probe).fontSize);
          probe.remove();
          const size = (e) => parseFloat(getComputedStyle(e).fontSize);
          const fields = [
            ...document.querySelectorAll('#c-Field [data-slot="field"]'),
          ]
            .filter((field) =>
              field.querySelector(
                "input:not([type=hidden]):not([type=checkbox]),textarea,[data-slot=field-value]",
              ),
            )
            .map((field) => ({
              label: size(field.querySelector('[data-slot="field-label"]')),
              control: size(
                field.querySelector(
                  'input:not([type=hidden]):not([type=checkbox]),textarea,[data-slot="field-value"]',
                ) ?? field,
              ),
              form: !!field.querySelector(
                "input:not([type=hidden]):not([type=checkbox]),textarea",
              ),
            }));
          const cells = [
            ...document.querySelectorAll(
              "#c-Table td,#c-Table th,#c-DataTable td.px-md:not(:has(button,input)),#c-DataTable th:not(:has(button,input))",
            ),
          ]
            .filter((e) => e.textContent.trim())
            .map(size);
          const filter = document.querySelector("#c-FilterBar");
          const controls = filter
            ? [
                ...filter.querySelectorAll(
                  "input:not([type=hidden]),select,button",
                ),
              ]
                .filter(
                  (e) =>
                    (e.textContent.trim() || e.tagName !== "BUTTON") &&
                    e.getBoundingClientRect().width > 2 &&
                    e.getBoundingClientRect().height > 2 &&
                    getComputedStyle(e).visibility !== "hidden" &&
                    getComputedStyle(e).position !== "absolute",
                )
                .map((e) => ({ tag: e.tagName, size: size(e) }))
            : [];
          const actions = [
            ...document.querySelectorAll("#c-ActionButton button"),
          ].map(size);
          const breadcrumb = [
            ...document.querySelectorAll(
              '#c-Breadcrumb a,#c-Breadcrumb [aria-current="page"]',
            ),
          ].map(size);
          const cards = [
            ...document.querySelectorAll('[data-slot="otp-example-card"] h3'),
          ].map(size);
          const groups = [
            ...document.querySelectorAll('[data-slot="scope-group"]'),
          ].map((e) => parseFloat(getComputedStyle(e).rowGap));
          const status = [
            ...document.querySelectorAll('[data-slot="user-scope-status"]'),
          ].map((e) => ({
            images: e.querySelectorAll("img").length,
            icons: e.querySelectorAll("svg").length,
          }));
          const otpPanels = [
            ...document.querySelectorAll('[data-slot="otp-example-card"]'),
          ].map((card) => ({
            length: Number(card.dataset.otpLength),
            width: card.getBoundingClientRect().width,
            slots: [
              ...card.querySelectorAll('[data-slot="input-otp-slot"]'),
            ].map((slot) => ({
              width: slot.getBoundingClientRect().width,
              height: slot.getBoundingClientRect().height,
            })),
          }));
          const roleTitles = [
            ...document.querySelectorAll(
              '[data-slot="card-title"],[data-slot="empty-title"],#c-PanelCard [data-slot="section-header"][data-family="title"] h3',
            ),
          ].map(size);
          const roleDescriptions = [
            ...document.querySelectorAll(
              '[data-slot="card-description"],[data-slot="empty-description"]',
            ),
          ].map(size);
          return {
            body,
            roleTitles,
            roleDescriptions,
            fields,
            cells,
            controls,
            cards,
            otpPanels,
            groups,
            status,
            actions,
            breadcrumb,
          };
        });
        result.typography = typography;
        assert.equal(
          typography.body,
          { small: 12, default: 14, large: 16 }[font],
        );
        assert.ok(
          typography.fields.length > 20 &&
            typography.fields.every((f) => f.label === typography.body),
          "All form and readonly labels share the body scale",
        );
        assert.ok(
          typography.fields.every(
            (f) =>
              f.control ===
              (f.form && width < 768
                ? Math.max(16, typography.body)
                : typography.body),
          ),
          "Field values match; mobile focus floor is explicit",
        );
        assert.ok(
          typography.cells.length > 3 &&
            typography.cells.every((n) => n === typography.body),
          "Table primary content is body-sized",
        );
        assert.ok(
          typography.controls.length > 1 &&
            typography.controls.every(
              (c) =>
                c.size ===
                (width < 768 && c.tag !== "BUTTON"
                  ? Math.max(16, typography.body)
                  : typography.body),
            ),
          "Default filter values/actions use the same body scale",
        );
        assert.ok(
          typography.roleTitles.length >= 5 &&
            typography.roleTitles.every(
              (n) => n === { small: 14, default: 16, large: 18 }[font],
            ),
          "Content titles share their default role across card, empty and panel",
        );
        assert.ok(
          typography.roleDescriptions.length >= 3 &&
            typography.roleDescriptions.every(
              (n) => n === { small: 12, default: 12, large: 14 }[font],
            ),
          "Descriptions share their independent default role",
        );
        assert.ok(
          typography.cards.length === 2 &&
            typography.cards.every(
              (n) => n === { small: 16, default: 18, large: 20 }[font],
            ),
          "OTP panel titles use the shared title-lg role",
        );
        assert.deepEqual(
          typography.otpPanels.map((p) => p.length),
          [6, 8],
          "Both OTP lengths have composed panels",
        );
        const [six, eight] = typography.otpPanels;
        if (width >= 853) assert.ok(eight.width > six.width);
        const slotWidth = six.slots[0].width;
        for (const panel of typography.otpPanels) {
          assert.equal(panel.slots.length, panel.length);
          assert.ok(
            panel.slots.every(
              (slot) =>
                slot.width > 0 &&
                slot.width <= 56.1 &&
                Math.abs(slot.width - slot.height) < 0.1 &&
                Math.abs(slot.width - slotWidth) < 0.1,
            ),
            "Both OTP lengths use the same square slots, up to 56px",
          );
        }
        assert.ok(
          typography.groups.length > 0 &&
            typography.groups.every((n) => n >= 4),
          "Scope groups have breathing room",
        );
        assert.ok(
          typography.status.length === 0,
          "User identity does not contain a tenant scope row",
        );
        assert.ok(
          typography.actions.length >= 3 &&
            typography.actions.every((n) => n === typography.body),
          "ActionButton examples use default body size",
        );
        assert.ok(
          typography.breadcrumb.length >= 3 &&
            typography.breadcrumb.every((n) => n === typography.body),
          "Breadcrumb primary navigation uses body size",
        );
        const breadcrumbGeometry = await page
          .locator("#c-Breadcrumb")
          .evaluate((section) => {
            const rect = (e) => {
              const r = e.getBoundingClientRect();
              return { cy: r.y + r.height / 2, h: r.height };
            };
            return [...section.querySelectorAll("ol")].map((ol) =>
              [...ol.children].map(rect),
            );
          });
        assert.ok(
          breadcrumbGeometry.every((items) =>
            items.every((item) => Math.abs(item.cy - items[0].cy) < 1),
          ),
          "Breadcrumb separators and text centers align",
        );
        result.breadcrumbGeometry = breadcrumbGeometry;
        const launcher = page
          .locator("#c-ShellLauncher")
          .getByRole("button", { name: "功能域", exact: true });
        const icon = await launcher
          .locator("svg")
          .evaluate((e) => e.getBoundingClientRect().width);
        assert.equal(
          icon,
          24,
          "Launcher uses the shared large navigation icon",
        );
        for (const name of ["工具", "主题与语言工具"]) {
          const group = page.getByRole("toolbar", { name, exact: true });
          await group.hover();
          await page.waitForFunction((name) => {
            const e = [...document.querySelectorAll('[role="toolbar"]')].find(
              (e) => e.getAttribute("aria-label") === name,
            );
            return (
              e?.matches(":hover") &&
              getComputedStyle(e).backgroundColor !== "rgba(0, 0, 0, 0)"
            );
          }, name);
          const padding = await group.evaluate((e) =>
            parseFloat(getComputedStyle(e).paddingLeft),
          );
          assert.equal(
            padding,
            0,
            "Toolbar hover preserves zero group padding and fixed control targets",
          );
        }
        const shortcut = page.locator("#c-ShellSearchBox kbd").first();
        assert.match(await shortcut.textContent(), /\+\s*K/);
        result.status = "passed";
      }
  const launcherTrigger = page
    .locator("#c-ShellLauncher")
    .getByRole("button", { name: "功能域", exact: true });
  await launcherTrigger.click();
  const launcherPanel = page.getByRole("dialog", { name: "功能导航" });
  const launcherGeometry = () =>
    launcherPanel.evaluate((panel) => {
      const shortcuts = panel.querySelector('[data-slot="launcher-shortcuts"]');
      const groups = panel.querySelector('[data-slot="launcher-groups"]');
      return {
        shortcuts:
          getComputedStyle(shortcuts).gridTemplateColumns.split(" ").length,
        groups: getComputedStyle(groups).gridTemplateColumns.split(" ").length,
        divider: getComputedStyle(groups.children[1]).borderBlockStartWidth,
        fits: panel.scrollWidth <= panel.clientWidth,
      };
    });
  const wide = await launcherGeometry();
  assert.equal(wide.groups, 4);
  assert.equal(wide.shortcuts, 4);
  await page.setViewportSize({ width: 390, height: 900 });
  const narrow = await launcherGeometry();
  assert.equal(narrow.shortcuts, 2);
  assert.equal(narrow.groups, 1);
  assert.ok(parseFloat(narrow.divider) > 0);
  assert.equal(narrow.fits, true);
  await page.keyboard.press("Escape");

  await page.setViewportSize({ width: 1868, height: 893 });
  await page.evaluate(() => {
    document.documentElement.className = "vx-font-default density-default";
  });
  for (const id of [
    "c-Field",
    "c-Table",
    "c-FilterBar",
    "c-ShellToolbox",
    "c-ShellLauncher",
    "c-IdentityInfo",
    "c-ShellScopePanel",
    "c-ShellPanel",
    "c-ShellSearchBox",
  ]) {
    const section = page.locator(`#${id}`);
    await section.scrollIntoViewIfNeeded();
    await section.screenshot({ path: resolve(out, `${id}.png`) });
  }
  assert.deepEqual(errors, []);
  report.status = "passed";
  console.log(
    `Systematic closeout: ${report.cases.length} role matrices; ${report.inventory.atom.length + report.inventory.pattern.length} specimens inventoried`,
  );
} catch (error) {
  report.status = "failed";
  report.error = String(error);
  throw error;
} finally {
  await saveReport(report);
  await browser.close();
}
