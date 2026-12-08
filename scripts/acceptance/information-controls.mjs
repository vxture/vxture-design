/** Actual rendered typography, field geometry, dates and typed confirmation. */
import assert from "node:assert/strict";
import { resolve } from "node:path";
import {
  createAcceptanceRun,
  createAcceptancePage,
} from "./browser-harness.mjs";
const out = resolve("output/playwright/information-controls");
const { browser, fingerprint, saveReport } = await createAcceptanceRun(out);
const report = { status: "running", sourceDigest: fingerprint, cases: [] };
try {
  const { page, errors } = await createAcceptancePage(
    browser,
    "http://localhost:3060/pattern",
    1579,
    "#c-DatePicker",
  );
  for (const width of [390, 853, 1579])
    for (const density of ["compact", "default", "comfortable"])
      for (const font of ["small", "default", "large"]) {
        await page.setViewportSize({ width, height: 893 });
        await page.evaluate(
          ({ density, font }) => {
            const root = document.documentElement;
            for (const c of [...root.classList])
              if (c.startsWith("density-") || c.startsWith("vx-font-"))
                root.classList.remove(c);
            root.classList.add(`density-${density}`, `vx-font-${font}`);
          },
          { density, font },
        );
        await page.evaluate(async () => {
          await document.fonts.ready;
          await new Promise((r) =>
            requestAnimationFrame(() => requestAnimationFrame(r)),
          );
        });
        const measurements = await page.evaluate(() => {
          const h = (e) => e.getBoundingClientRect().height;
          const fields = ["fld2-id", "fld2-title", "fld2-owner"].map((id) => {
            const input = document.getElementById(id);
            const label = input.parentElement.querySelector(
              '[data-slot="field-label"]',
            );
            return { label: h(label), input: h(input) };
          });
          const facts = [...document.querySelectorAll("#c-FactList dt")].map(
            (dt) => ({
              label: getComputedStyle(dt).fontSize,
              value: getComputedStyle(dt.nextElementSibling).fontSize,
            }),
          );
          const dates = [
            ...document.querySelectorAll("#c-DatePicker button"),
          ].map((e) => ({
            width: e.getBoundingClientRect().width,
            parent: e.parentElement.getBoundingClientRect().width,
            full: e.classList.contains("w-full"),
          }));
          const first = document.querySelector("#c-Table tbody td");
          const last =
            document.querySelector("#c-Table tbody tr").lastElementChild;
          const number = document.querySelector(
            '#c-InputGroup input[placeholder="0.00"]',
          );
          const plain = document.createElement("span");
          plain.className = "text-body-default";
          plain.textContent = "0.00";
          document.body.append(plain);
          const normal = getComputedStyle(plain).fontSize;
          const numberFont = number ? getComputedStyle(number).fontSize : null;
          plain.remove();
          return {
            fields,
            facts,
            dates,
            inset: [
              parseFloat(getComputedStyle(first).paddingLeft),
              parseFloat(getComputedStyle(last).paddingRight),
            ],
            normal,
            numberFont,
          };
        });
        const result = {
          width,
          density,
          font,
          status: "running",
          measurements,
        };
        report.cases.push(result);
        assert.ok(
          Math.max(...measurements.fields.map((f) => f.label)) -
            Math.min(...measurements.fields.map((f) => f.label)) <=
            1,
          "Hint icons must not raise label rows",
        );
        assert.ok(
          measurements.fields.every(
            (f) => f.input === measurements.fields[0].input,
          ),
          "Field control heights match",
        );
        assert.ok(
          measurements.facts.length >= 4 &&
            measurements.facts.every((f) => f.label === f.value),
          "Fact labels and values use the same size",
        );
        assert.ok(
          measurements.dates.every((d) => !d.full),
          "Date controls never fill the available width",
        );
        assert.ok(
          measurements.inset.every((n) => n >= 8),
          "Table content has edge insets",
        );
        assert.equal(
          parseFloat(measurements.numberFont),
          width < 768
            ? Math.max(16, parseFloat(measurements.normal))
            : parseFloat(measurements.normal),
          "Numbers use the default body size",
        );
        const trigger = page
          .locator("#c-SearchSelect")
          .getByRole("combobox")
          .first();
        await trigger.click();
        const option = page
          .getByRole("option")
          .filter({ hasText: "稳定通道" })
          .first();
        await option.waitFor();
        const selectedFont = await trigger.evaluate(
          (e) => getComputedStyle(e).fontSize,
        );
        const optionFont = await option.evaluate(
          (e) => getComputedStyle(e).fontSize,
        );
        assert.equal(
          selectedFont,
          optionFont,
          "Selected value and choices must match",
        );
        await page.keyboard.press("Escape");
        result.status = "passed";
      }
  await page.setViewportSize({ width: 1579, height: 893 });
  await page.evaluate(() => {
    document.documentElement.className = "vx-font-default density-default";
  });
  await page
    .locator("#c-AlertDialog")
    .getByRole("button", { name: "删除工作空间" })
    .click();
  const dialog = page.getByRole("alertdialog");
  await dialog.waitFor();
  const action = dialog.getByRole("button", { name: "删除", exact: true });
  assert.ok(await action.isDisabled());
  await dialog.getByRole("textbox").fill("DEMO-workspace");
  assert.ok(await action.isDisabled());
  await dialog.getByRole("textbox").fill("demo-workspace");
  assert.ok(await action.isEnabled());
  await dialog.screenshot({ path: resolve(out, "typed-confirmation.png") });
  await dialog.getByRole("button", { name: "取消" }).click();
  await page
    .locator("#c-AlertDialog")
    .getByRole("button", { name: "删除工作空间" })
    .click();
  assert.equal(await dialog.getByRole("textbox").inputValue(), "");
  assert.ok(await action.isDisabled());
  await dialog.getByRole("button", { name: "取消" }).click();
  for (const side of ["right", "left"]) {
    await page
      .locator("#c-Drawer")
      .getByRole("button", { name: `打开 Drawer（side=${side}）` })
      .click();
    const drawer = page.getByRole("dialog", { name: "模型详情" });
    await drawer.waitFor();
    const box = await drawer.boundingBox();
    assert.ok(box.width > 300 && box.width < 1579);
    await drawer.screenshot({ path: resolve(out, `drawer-${side}.png`) });
    await page.keyboard.press("Escape");
    await drawer.waitFor({ state: "hidden" });
  }
  for (const id of [
    "c-Field",
    "c-DatePicker",
    "c-FactList",
    "c-Table",
    "c-ToggleGroup",
  ]) {
    const section = page.locator(`#${id}`);
    await section.scrollIntoViewIfNeeded();
    await section.screenshot({ path: resolve(out, `${id}.png`) });
  }
  assert.deepEqual(errors, [], "No uncaught browser errors");
  report.status = "passed";
  console.log(
    `Information controls: ${report.cases.length} preference cases and confirmation/drawers passed`,
  );
} catch (error) {
  report.status = "failed";
  report.error = String(error);
  throw error;
} finally {
  await saveReport(report);
  await browser.close();
}
