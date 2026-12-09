/** Exercise shared menu layout, groups, native links and confirmation focus in Chromium. */
import assert from "node:assert/strict";
import { resolve } from "node:path";
import {
  createAcceptanceRun,
  createAcceptancePage,
} from "./browser-harness.mjs";
const out = resolve("output/playwright/menus");
const { browser, fingerprint, saveReport } = await createAcceptanceRun(out);
const report = { status: "running", sourceDigest: fingerprint, cases: [] };
try {
  const { page, errors } = await createAcceptancePage(
    browser,
    "http://localhost:3060/pattern",
    1579,
    "#c-ActionMenu",
  );
  for (const width of [390, 853, 1579]) {
    await page.setViewportSize({ width, height: 893 });
    for (const theme of ["light", "dark"])
      for (const density of ["compact", "default", "comfortable"])
        for (const font of ["small", "default", "large"]) {
          await page.evaluate(
            ({ theme, density, font }) => {
              const root = document.documentElement;
              for (const c of [...root.classList])
                if (c.startsWith("density-") || c.startsWith("vx-font-"))
                  root.classList.remove(c);
              root.classList.toggle("dark", theme === "dark");
              root.classList.add(`density-${density}`, `vx-font-${font}`);
            },
            { theme, density, font },
          );
          const trigger = page.getByRole("button", {
            name: "标准操作菜单",
            exact: true,
          });
          await trigger.click();
          const menu = page.getByRole("menu", {
            name: "标准操作菜单",
            exact: true,
          });
          await menu.waitFor();
          await menu.evaluate(async (e) => {
            await Promise.all(
              e
                .getAnimations({ subtree: true })
                .map((a) => a.finished.catch(() => {})),
            );
          });
          assert.equal(await menu.getByRole("menuitem").count(), 14);
          assert.equal(await menu.getByRole("separator").count(), 6);
          const geometry = await menu.evaluate((e) => {
            const r = e.getBoundingClientRect();
            const rows = [...e.querySelectorAll('[role="menuitem"]')];
            return {
              x: r.x,
              right: r.right,
              width: r.width,
              scroll: e.scrollWidth,
              labels: rows.map(
                (row) =>
                  row
                    .querySelector('[data-slot="menu-item-label"]')
                    .getBoundingClientRect().x,
              ),
              leading: rows.map(
                (row) =>
                  row
                    .querySelector('[data-slot="menu-item-leading"]')
                    .getBoundingClientRect().width,
              ),
              link: [...e.querySelectorAll("a")].map((a) => ({
                href: a.getAttribute("href"),
                target: a.target,
                rel: a.rel,
                tail: Boolean(
                  a.querySelector('[data-slot="menu-item-trailing"]'),
                ),
              })),
            };
          });
          report.cases.push({ width, theme, density, font, geometry });
          assert.ok(
            geometry.x >= -1 && geometry.right <= width + 1,
            "Menu fits viewport",
          );
          assert.ok(
            geometry.scroll <= geometry.width + 1,
            "No clipped horizontal contents",
          );
          assert.ok(
            geometry.labels.every(
              (x) => Math.abs(x - geometry.labels[0]) < 0.1,
            ),
            "All names align",
          );
          assert.ok(
            geometry.leading.every((x) => Math.abs(x - 16) < 0.1),
            "Leading slot remains 16px",
          );
          assert.equal(geometry.link[1].target, "_blank");
          assert.ok(geometry.link[1].rel.includes("noopener"));
          assert.equal(geometry.link[1].tail, true);
          assert.equal(
            await menu
              .getByRole("menuitem", { name: "下移", exact: true })
              .getAttribute("aria-disabled"),
            "true",
          );
          if (
            width === 1579 &&
            theme === "light" &&
            density === "default" &&
            font === "default"
          )
            await menu.screenshot({ path: resolve(out, "standard-menu.png") });
          await page.keyboard.press("Escape");
          await menu.waitFor({ state: "hidden" });
        }
  }
  await page.evaluate(() => {
    document.documentElement.className = "vx-font-default density-default";
  });
  const trigger = page.getByRole("button", {
    name: "标准操作菜单",
    exact: true,
  });
  await trigger.focus();
  await page.keyboard.press("Enter");
  await page.getByRole("menu", { name: "标准操作菜单", exact: true }).waitFor();
  await page.waitForFunction(
    () => document.activeElement?.getAttribute("role") === "menuitem",
  );
  await page.keyboard.press("End");
  await page.waitForFunction(
    () => document.activeElement?.textContent?.trim() === "删除",
  );
  await page.keyboard.press("Enter");
  await page.getByRole("alertdialog").waitFor();
  await page.keyboard.press("Escape");
  await page.getByRole("alertdialog").waitFor({ state: "hidden" });
  assert.equal(
    await trigger.evaluate((e) => e === document.activeElement),
    true,
    "Confirmation returns focus to trigger",
  );
  await trigger.click();
  await page.getByRole("menuitem", { name: "编辑", exact: true }).click();
  await page
    .getByRole("status")
    .filter({ hasText: "最近操作：编辑" })
    .waitFor();
  await page
    .getByRole("button", { name: "有组名的标准操作菜单", exact: true })
    .click();
  await page.getByRole("group", { name: "访问", exact: true }).waitFor();
  assert.equal(
    await page.getByRole("group", { name: "访问", exact: true }).count(),
    1,
  );
  await page
    .getByRole("menu", { name: "有组名的标准操作菜单", exact: true })
    .screenshot({ path: resolve(out, "named-menu.png") });
  await page.keyboard.press("Escape");
  await page
    .getByRole("menu", { name: "有组名的标准操作菜单", exact: true })
    .waitFor({ state: "hidden" });
  await page
    .getByText("在这块区域里右键", { exact: true })
    .click({ button: "right" });
  await page.getByRole("menuitem", { name: "重命名", exact: true }).waitFor();
  assert.equal(
    await page
      .getByRole("menuitem", { name: "重命名", exact: true })
      .locator('[data-slot="menu-item-leading"]')
      .count(),
    1,
  );
  await page.keyboard.press("Escape");
  assert.deepEqual(errors, []);
  report.status = "passed";
} catch (error) {
  report.status = "failed";
  report.error = String(error);
  throw error;
} finally {
  await saveReport(report);
  await browser.close();
}
