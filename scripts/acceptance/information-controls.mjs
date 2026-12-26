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
async function comboboxGeometry(anchor, popup) {
  await popup.waitFor();
  // Ignore the popup scale during the opening animation.
  await popup.evaluate((element) =>
    Promise.all(
      element
        .getAnimations()
        .map((animation) => animation.finished.catch(() => {})),
    ),
  );
  const anchorWidth = await anchor.evaluate(
    (element) => element.getBoundingClientRect().width,
  );
  const popupSize = await popup.evaluate((element) => {
    const box = element.getBoundingClientRect();
    return {
      width: box.width,
      left: box.left,
      right: box.right,
      viewport: document.documentElement.clientWidth,
    };
  });
  assert.ok(
    popupSize.width >= anchorWidth - 0.51,
    "Combobox popup is at least as wide as the complete anchor",
  );
  assert.ok(
    popupSize.left >= -0.51 && popupSize.right <= popupSize.viewport + 0.51,
    "Combobox popup remains inside the viewport",
  );
  return { anchorWidth, popupWidth: popupSize.width };
}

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
            '#c-InputGroup input[name="amount"]',
          );
          const plain = document.createElement("span");
          plain.className = "text-body-default";
          plain.textContent = "0.00";
          document.body.append(plain);
          const normal = getComputedStyle(plain).fontSize;
          const numberFont = number ? getComputedStyle(number).fontSize : null;
          const separators = [
            ...document.querySelectorAll(
              "#c-Field [data-slot=field-label-separator]",
            ),
          ].map((separator) => ({
            visible: getComputedStyle(separator).display !== "none",
            orientation:
              separator.closest("[data-orientation]").dataset.orientation,
          }));
          const steppers = [
            ...document.querySelectorAll(
              "#c-InputGroup [data-slot=input-group-stepper]",
            ),
          ].map((stepper) => {
            const group = stepper.parentElement;
            const input = group.querySelector('input[type="number"]');
            const suffix = group.querySelector('[data-align="inline-end"]');
            return {
              inputRight: input.getBoundingClientRect().right,
              unitLeft: suffix.getBoundingClientRect().left,
              unitRight: suffix.getBoundingClientRect().right,
              buttonsLeft: stepper.getBoundingClientRect().left,
              buttons: [...stepper.querySelectorAll("button")].map(
                (button) => button.getBoundingClientRect().top,
              ),
            };
          });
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
            separators,
            steppers,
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
        assert.ok(measurements.separators.length > 0);
        assert.ok(
          measurements.separators.every(
            ({ visible, orientation }) =>
              orientation === "labeled" && visible === width >= 640,
          ),
          "Field label punctuation only appears in the side-by-side layout",
        );
        assert.equal(measurements.steppers.length, 2);
        for (const stepper of measurements.steppers) {
          assert.ok(stepper.inputRight <= stepper.unitLeft + 0.1);
          assert.ok(stepper.unitRight <= stepper.buttonsLeft + 0.1);
          assert.ok(stepper.buttons[1] > stepper.buttons[0]);
        }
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
        const comboboxPopup = page.locator(
          '[data-slot="combobox-content"]:visible',
        );
        for (const label of ["选择技术", "选择渲染模式"]) {
          const field = page
            .locator('#c-Combobox [data-slot="input-group"]')
            .filter({
              has: page.getByRole("combobox", { name: label, exact: true }),
            });
          await field.getByRole("button", { name: "Open options" }).click();
          const geometry = await comboboxGeometry(field, comboboxPopup);
          if (label === "选择渲染模式")
            assert.ok(
              geometry.popupWidth > geometry.anchorWidth + 1,
              "Long options expand the popup beyond its anchor",
            );
          (measurements.comboboxes ??= []).push({ label, ...geometry });
          await page.keyboard.press("Escape");
          await comboboxPopup.waitFor({ state: "hidden" });
        }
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
        measurements.searchSelect = await comboboxGeometry(
          trigger,
          comboboxPopup,
        );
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
        // A date range exposes both months at once, without shrinking date cells.
        const rangeTrigger = page.locator("#c-DatePicker button").nth(1);
        await rangeTrigger.click();
        const rangePopup = page
          .locator('[data-slot="popover-content"]')
          .filter({ has: page.getByRole("grid") });
        await rangePopup.waitFor();
        await rangePopup.evaluate(async (popup) => {
          await Promise.all(
            popup
              .getAnimations()
              .map((animation) => animation.finished.catch(() => {})),
          );
        });
        const rangeGeometry = await rangePopup.evaluate((popup) => {
          const box = (e) => {
            const r = e.getBoundingClientRect();
            return {
              x: r.x,
              y: r.y,
              w: r.width,
              h: r.height,
              right: r.right,
              bottom: r.bottom,
            };
          };
          const grids = [...popup.querySelectorAll('[role="grid"]')];
          return {
            popup: box(popup),
            grids: grids.map(box),
            cells: grids.map((grid) => box(grid.querySelector("button"))),
          };
        });
        result.rangeGeometry = rangeGeometry;
        assert.equal(rangeGeometry.grids.length, 2, "Range shows two months");
        assert.ok(
          rangeGeometry.cells.every(
            (c) => Math.abs(c.w - 40) < 0.1 && Math.abs(c.h - 40) < 0.1,
          ),
          "Date cells retain their 40px square targets",
        );
        if (width >= 640) {
          assert.ok(
            Math.abs(rangeGeometry.grids[0].y - rangeGeometry.grids[1].y) < 1,
            "Wide layout aligns both grids",
          );
          assert.ok(
            rangeGeometry.grids[1].x >= rangeGeometry.grids[0].right,
            "Wide layout places months side by side",
          );
        } else {
          assert.ok(
            rangeGeometry.grids[1].y >= rangeGeometry.grids[0].bottom,
            "Narrow layout stacks the months",
          );
        }
        assert.ok(
          rangeGeometry.popup.x >= 0 &&
            rangeGeometry.popup.right <= width + 1 &&
            rangeGeometry.popup.y >= 0 &&
            rangeGeometry.popup.bottom <= 894,
          "Range popup stays inside the viewport",
        );
        if (density === "default" && font === "default")
          await rangePopup.screenshot({
            path: resolve(out, `range-${width}.png`),
          });
        await page.keyboard.press("Escape");
        await page.mouse.move(0, 0);
        await page.waitForFunction(() => {
          const group = document.querySelector(
            '#c-ButtonGroup [data-slot="button-group-text"]',
          )?.parentElement;
          if (!group) return false;
          const styles = [...group.children].map((e) => getComputedStyle(e));
          return styles.every(
            (s) =>
              s.fontSize === styles[0].fontSize &&
              s.backgroundColor === styles[0].backgroundColor,
          );
        });
        const groupGeometry = await page
          .locator('#c-ButtonGroup [data-slot="button-group-text"]')
          .evaluate((text) =>
            [...text.parentElement.children].map((e) => {
              const r = e.getBoundingClientRect(),
                s = getComputedStyle(e);
              return {
                x: r.x,
                y: r.y,
                right: r.right,
                height: r.height,
                border: s.borderTopColor,
                borderWidth: s.borderTopWidth,
                font: s.fontSize,
                background: s.backgroundColor,
                tl: s.borderTopLeftRadius,
                tr: s.borderTopRightRadius,
              };
            }),
          );
        result.groupGeometry = groupGeometry;
        assert.ok(
          groupGeometry.every(
            (g) =>
              g.border === groupGeometry[0].border &&
              g.borderWidth === "1px" &&
              g.height === groupGeometry[0].height &&
              g.y === groupGeometry[0].y,
          ),
          "Static and interactive group members share borders and height",
        );
        assert.equal(
          groupGeometry[0].tl,
          groupGeometry[2].tr,
          "Outer corner radii match",
        );
        for (let i = 1; i < groupGeometry.length; i++) {
          assert.equal(
            groupGeometry[i].tl,
            "0px",
            "Internal corners remain square",
          );
          assert.ok(
            Math.abs(groupGeometry[i].x - groupGeometry[i - 1].right + 1) < 0.1,
            "Seams overlap a single border",
          );
        }
        const amount = page.locator('#c-InputGroup input[name="amount"]');
        const amountHierarchy = await amount.evaluate((input) => {
          const unit = input.parentElement.querySelector(
            '[data-align="inline-end"]',
          );
          return {
            value: input.value,
            font: parseFloat(getComputedStyle(input).fontSize),
            unitFont: parseFloat(getComputedStyle(unit).fontSize),
            color: getComputedStyle(input).color,
            unitColor: getComputedStyle(unit).color,
            submitted: new FormData(
              (() => {
                const f = document.createElement("form");
                f.append(input.cloneNode());
                return f;
              })(),
            ).get("amount"),
          };
        });
        assert.equal(amountHierarchy.value, "1280.00");
        assert.equal(amountHierarchy.submitted, "1280.00");
        assert.ok(
          amountHierarchy.font >= amountHierarchy.unitFont &&
            amountHierarchy.color !== amountHierarchy.unitColor,
          "Real monetary value is stronger than its unit",
        );
        result.amountHierarchy = amountHierarchy;
        const readonlyFonts = await page
          .locator(
            '#c-Field [data-presentation="display"]:has(> [data-slot="field-value"])',
          )
          .evaluateAll((fields) =>
            fields.map((field) => ({
              label: getComputedStyle(
                field.querySelector('[data-slot="field-label"]'),
              ).fontSize,
              value: getComputedStyle(
                field.querySelector('[data-slot="field-value"]'),
              ).fontSize,
            })),
          );
        assert.ok(
          readonlyFonts.length >= 10 &&
            readonlyFonts.every((f) => f.label === f.value),
          "Readonly label/value typography matches in every layout",
        );
        result.readonlyFonts = readonlyFonts;
        const banner = page.locator('#c-Banner [data-slot="banner"]').last();
        const notificationGeometry = async (locator) =>
          locator.evaluate((root) => {
            const rect = (e) => {
              const r = e.getBoundingClientRect();
              return {
                x: r.x,
                y: r.y,
                right: r.right,
                bottom: r.bottom,
                w: r.width,
                h: r.height,
                cy: r.y + r.height / 2,
              };
            };
            const get = (slot) =>
              root.querySelector(`[data-slot="notification-${slot}"]`);
            return {
              root: rect(root),
              icon: rect(get("icon")),
              title: rect(get("title")),
              description: rect(get("description")),
              actions: rect(get("actions")),
              close: rect(get("close")),
            };
          });
        const checkNotification = (g) => {
          assert.ok(
            g.title.h >= 32 && g.close.h === 32 && g.close.w === 32,
            "Notification header and close use 32px targets",
          );
          assert.ok(
            Math.abs(g.icon.cy - g.close.cy) < 1 &&
              Math.abs(g.actions.cy - g.close.cy) < 1,
            "Icon/actions/close centers align",
          );
          assert.ok(
            g.title.y === g.close.y && g.description.y >= g.title.bottom,
            "Description follows the header",
          );
          assert.ok(
            Math.abs(g.description.x - g.title.x) < 1,
            "Description aligns with the title",
          );
          assert.ok(
            g.icon.right <= g.title.x &&
              g.title.right <= g.actions.x &&
              g.actions.right <= g.close.x,
            "Header blocks do not overlap",
          );
          assert.ok(
            g.root.x >= 0 && g.root.right <= width + 1,
            "Notification fits viewport",
          );
        };
        await banner.scrollIntoViewIfNeeded();
        const bannerGeometry = await notificationGeometry(banner);
        checkNotification(bannerGeometry);
        result.bannerGeometry = bannerGeometry;
        await page
          .locator("#c-Toast")
          .getByRole("button", { name: "info", exact: true })
          .click();
        const toast = page.locator('[data-slot="toast"]').last();
        await toast.waitFor();
        const toastGeometry = await notificationGeometry(toast);
        checkNotification(toastGeometry);
        result.toastGeometry = toastGeometry;
        if (density === "default" && font === "default") {
          await toast.screenshot({ path: resolve(out, `toast-${width}.png`) });
          await banner.screenshot({
            path: resolve(out, `banner-${width}.png`),
          });
        }
        await toast.locator('[data-slot="notification-close"]').click();
        await toast.waitFor({ state: "hidden" });
        result.status = "passed";
      }
  await page.setViewportSize({ width: 1579, height: 893 });
  await page.evaluate(() => {
    document.documentElement.className = "vx-font-default density-default";
  });
  // Each input family shares the same controlled acceptance mechanism.
  for (const [route, kind] of [
    ["/atom", "input"],
    ["/atom", "textarea"],
    ["/pattern", "group"],
  ]) {
    await page.goto(`http://localhost:3060${route}`);
    const demo = page.locator(
      `[data-slot="input-suggestion-demo"][data-kind="${kind}"]`,
    );
    await demo.waitFor();
    const input = demo.locator("input,textarea");
    const expected = await input.getAttribute("placeholder");
    await demo.getByRole("button", { name: "验证提交值" }).click();
    assert.ok(
      (await demo.locator("output").textContent()).includes("提交值为空"),
    );
    await input.focus();
    await page.keyboard.press("ArrowRight");
    assert.equal(await input.inputValue(), expected);
    await demo.getByRole("button", { name: "验证提交值" }).click();
    assert.ok((await demo.locator("output").textContent()).includes(expected));
    await input.fill("");
    await demo.getByRole("button", { name: "接纳建议" }).click();
    assert.equal(await input.inputValue(), expected);
    await input.fill("123");
    await input.focus();
    await page.keyboard.press("ArrowRight");
    assert.equal(await input.inputValue(), "123");
    if (kind === "group") {
      await demo.getByRole("button", { name: "增加金额", exact: true }).click();
      assert.equal(await input.inputValue(), "124");
      await demo.getByRole("button", { name: "减少金额", exact: true }).click();
      assert.equal(await input.inputValue(), "123");
      await input.press("ArrowUp");
      assert.equal(await input.inputValue(), "124");
      await demo.getByRole("button", { name: "验证提交值" }).click();
      assert.equal(await demo.locator("output").textContent(), "提交值：124");
    }
    await demo.screenshot({ path: resolve(out, `suggestion-${kind}.png`) });
  }
  await page.goto("http://localhost:3060/pattern");
  await page.locator("#c-DatePicker").waitFor();
  const rangeTrigger = page.locator("#c-DatePicker button").nth(1);
  await rangeTrigger.click();
  const rangePopup = page
    .locator('[data-slot="popover-content"]')
    .filter({ has: page.getByRole("grid") });
  await rangePopup
    .getByRole("grid")
    .nth(0)
    .getByRole("button", { name: /15th/ })
    .click();
  assert.equal(
    await rangePopup.getByRole("grid").count(),
    2,
    "First endpoint leaves both months open",
  );
  await rangePopup
    .getByRole("grid")
    .nth(1)
    .getByRole("button", { name: /15th/ })
    .click();
  assert.ok(
    await rangePopup.isVisible(),
    "Complete draft remains open until confirmed",
  );
  assert.ok(
    !(await rangeTrigger.textContent()).includes("–"),
    "Draft does not change the actual trigger value",
  );
  await rangePopup.getByRole("button", { name: "放弃", exact: true }).click();
  await rangePopup.waitFor({ state: "hidden" });
  assert.ok(
    !(await rangeTrigger.textContent()).includes("–"),
    "Cancel preserves committed value",
  );
  await rangeTrigger.click();
  assert.ok(
    await rangePopup
      .getByRole("button", { name: "确认", exact: true })
      .isDisabled(),
    "Reopening discards incomplete/uncommitted ranges",
  );
  await rangePopup
    .getByRole("grid")
    .nth(0)
    .getByRole("button", { name: /15th/ })
    .click();
  await rangePopup
    .getByRole("grid")
    .nth(1)
    .getByRole("button", { name: /15th/ })
    .click();
  const dayLabels = await rangePopup
    .getByRole("grid")
    .locator("button[aria-label]")
    .evaluateAll((buttons) => buttons.map((b) => b.getAttribute("aria-label")));
  assert.equal(
    new Set(dayLabels).size,
    dayLabels.length,
    "Each visible date appears only once across the months",
  );
  await rangePopup.screenshot({ path: resolve(out, "range-confirmation.png") });
  await rangePopup.getByRole("button", { name: "确认", exact: true }).click();
  await rangePopup.waitFor({ state: "hidden" });
  assert.ok(
    (await rangeTrigger.textContent()).includes("–"),
    "Cross-month range is reflected in the trigger",
  );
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
    assert.ok(
      Math.abs(box.width - 512) < 0.01,
      "Default Drawer uses panel-md token (512px), within browser subpixel precision",
    );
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
    "c-ButtonGroup",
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
