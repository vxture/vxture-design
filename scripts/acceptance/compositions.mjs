/** Rendered composition contracts; one browser/page, serial preference matrix. */
import assert from "node:assert/strict";
import { resolve } from "node:path";
import {
  createAcceptanceRun,
  createAcceptancePage,
} from "./browser-harness.mjs";

const base = process.argv[2] || "http://localhost:3060/pattern";
assert.ok(["localhost", "127.0.0.1"].includes(new URL(base).hostname));
const out = resolve("output/playwright/compositions");
const { fingerprint, browser, saveReport } = await createAcceptanceRun(out);
const report = {
  status: "running",
  sourceDigest: fingerprint,
  browser: browser.version(),
  cases: [],
};
try {
  const { page, errors } = await createAcceptancePage(
    browser,
    base,
    1579,
    "#c-MetricListCard",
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
          // Numeric text widths are observed and reconciled after a layout change.
          await page.evaluate(
            () =>
              new Promise((resolve) =>
                requestAnimationFrame(() => requestAnimationFrame(resolve)),
              ),
          );
          const measurements = await page.evaluate(() => {
            const rect = (e) => {
              const r = e.getBoundingClientRect();
              return {
                x: r.x,
                y: r.y,
                width: r.width,
                height: r.height,
                right: r.right,
                bottom: r.bottom,
              };
            };
            return {
              numericColumns: [...document.querySelectorAll("table")].flatMap(
                (table) => {
                  const groups = new Map();
                  for (const span of table.querySelectorAll(
                    "[data-numeric-column]",
                  )) {
                    const range = document.createRange();
                    range.selectNodeContents(span);
                    const cells = groups.get(span.dataset.numericColumn) ?? [];
                    cells.push({
                      width: rect(span).width,
                      textWidth: range.getBoundingClientRect().width,
                    });
                    groups.set(span.dataset.numericColumn, cells);
                  }
                  return [...groups.values()];
                },
              ),
              tableEdges: [
                ...document.querySelectorAll("#c-DataTable tbody tr"),
              ].map((row) => ({
                first: rect(row.firstElementChild).width,
                last: rect(row.lastElementChild).width,
              })),
              metricPairs: [
                ...document.querySelectorAll(
                  "#c-MetricGrid [data-slot=metric-value-row]",
                ),
              ]
                .filter((row) => row.children.length > 1)
                .map((row) => ({
                  width: rect(row).width,
                  gap: Number.parseFloat(getComputedStyle(row).columnGap),
                  value: rect(row.children[0]),
                  trend: rect(row.children[1]),
                })),
              resources: [
                ...document.querySelectorAll(
                  "#c-ShellPanel [data-slot=resource-panel]",
                ),
              ].map((panel) => ({
                width: rect(panel).width,
                scroll: panel.scrollWidth,
                text: panel.textContent,
                borderStyle: getComputedStyle(panel.children[1]).borderTopStyle,
                borderWidth: getComputedStyle(panel.children[1]).borderTopWidth,
                progress: panel.querySelectorAll('[role="progressbar"]').length,
              })),
              slots: [
                ...document.querySelectorAll("[data-slot=input-otp-slot]"),
              ].map((e) => ({ ...rect(e), size: e.dataset.size })),
              otpPanels: [
                ...document.querySelectorAll("[data-slot=otp-example-card]"),
              ].map((card) => {
                const slots = [
                  ...card.querySelectorAll("[data-slot=input-otp-slot]"),
                ];
                return {
                  length: Number(card.dataset.otpLength),
                  separators: [
                    ...card.querySelectorAll("[data-slot=input-otp-separator]"),
                  ].map((e) => e.textContent.trim()),
                  groupLengths: [
                    ...card.querySelectorAll("[data-slot=input-otp-group]"),
                  ].map(
                    (g) =>
                      g.querySelectorAll("[data-slot=input-otp-slot]").length,
                  ),
                  first: rect(slots[0]),
                  last: rect(slots.at(-1)),
                  button: rect(card.querySelector("[data-slot=button]")),
                  digits: slots.map((e) => ({
                    font: Number.parseFloat(
                      getComputedStyle(e.firstElementChild).fontSize,
                    ),
                    height: rect(e).height,
                  })),
                };
              }),
              cards: [
                ...document.querySelectorAll("#c-MetricListCard article"),
              ].map((e) => {
                const title = e.querySelector("header span.truncate");
                const action = e.querySelector("header button");
                return {
                  display: getComputedStyle(e).display,
                  title: rect(title),
                  metric: rect(e.querySelector("b")),
                  action: action ? rect(action) : null,
                };
              }),
              fields: [
                ...document.querySelectorAll(
                  "#c-Field [data-orientation=labeled]",
                ),
              ].map((e) => {
                const label = e.querySelector("[data-slot=field-label]");
                const value = e.querySelector(
                  "[data-slot=field-value],input,textarea,button[role=combobox]",
                );
                return {
                  label: label ? rect(label) : null,
                  value: value ? rect(value) : null,
                };
              }),
              headingOverflow: [
                ...document.querySelectorAll(
                  "section[id] h1,section[id] h2,section[id] h3,section[id] h4",
                ),
              ]
                .filter((e) => e.scrollWidth > e.clientWidth + 1)
                .map((e) => ({
                  text: e.textContent,
                  width: e.clientWidth,
                  scroll: e.scrollWidth,
                  html: e.outerHTML,
                  wrap: getComputedStyle(e).overflowWrap,
                })),
              footerActions: Boolean(
                document.querySelector("#c-MetricListCard footer button"),
              ),
              headerActions: [
                ...document.querySelectorAll(
                  '[data-slot="section-header"], [data-slot="view-header"]',
                ),
              ]
                .filter((e) =>
                  /^(有描述|无描述|无图标、无描述|[一二三四]级标题)/.test(
                    e.querySelector("h1,h2,h3,h4")?.textContent ?? "",
                  ),
                )
                .map((e) => {
                  const title = e.querySelector("h1,h2,h3,h4"),
                    description = e.querySelector("p"),
                    action = e.querySelector('[data-slot="header-actions"]');
                  return {
                    availableWidth: e.getBoundingClientRect().width,
                    contentBasis: parseFloat(
                      getComputedStyle(
                        e.querySelector('[data-slot="header-content"]'),
                      ).flexBasis,
                    ),
                    columnGap: parseFloat(getComputedStyle(e).columnGap),
                    content: rect(
                      e.querySelector('[data-slot="header-content"]'),
                    ),
                    title: rect(title),
                    description: description ? rect(description) : null,
                    action: rect(action),
                    buttons: action.querySelectorAll("button").length,
                  };
                }),
            };
          });
          const result = {
            width,
            theme,
            density,
            font,
            status: "running",
            measurements,
          };
          report.cases.push(result);
          assert.ok(measurements.slots.length >= 6, "OTP specimen must exist");
          assert.ok(
            measurements.numericColumns.length >= 2,
            "Formatted counts and money use measured numeric blocks",
          );
          for (const cells of measurements.numericColumns) {
            const expected = Math.ceil(
              Math.max(...cells.map((c) => c.textWidth)),
            );
            assert.ok(
              cells.every((c) => Math.abs(c.width - expected) < 1.1),
              "Numeric blocks share the widest formatted text, not a fixed character budget",
            );
          }
          assert.ok(
            measurements.tableEdges.length > 0,
            "DataTable has functional columns",
          );
          assert.ok(
            measurements.tableEdges.every(
              (e) =>
                Math.abs(e.first - 64) < 0.1 && Math.abs(e.last - 64) < 0.1,
            ),
            "DataTable leading/trailing columns stay 64px",
          );
          for (const pair of measurements.metricPairs)
            if (
              pair.value.width + pair.trend.width + pair.gap <=
              pair.width + 0.1
            )
              assert.ok(
                Math.abs(pair.value.bottom - pair.trend.bottom) < 0.1,
                "Metric trend follows value with bottom alignment when it fits",
              );
          assert.equal(
            measurements.resources.length,
            2,
            "Management and product resource panels both exist",
          );
          for (const panel of measurements.resources) {
            assert.equal(panel.progress, 2);
            assert.equal(panel.borderStyle, "dashed");
            assert.notEqual(panel.borderWidth, "0px");
            assert.ok(
              !panel.text.includes("T-2222888885") &&
                !panel.text.includes("30%"),
              "Identifiers and usage details stay out of the summary",
            );
            assert.ok(
              panel.scroll <= panel.width + 1,
              "Resource panel content fits its surface",
            );
          }
          assert.equal(
            measurements.headerActions.length,
            7,
            "All header action specimens must exist",
          );
          for (const header of measurements.headerActions) {
            assert.equal(
              header.buttons,
              2,
              "Header shows action and persistent more trigger",
            );
            if (
              header.contentBasis + header.action.width + header.columnGap <=
              header.availableWidth + 0.1
            ) {
              assert.ok(
                Math.abs(header.action.bottom - header.content.bottom) < 0.1,
                "All heading levels align content and actions at the bottom",
              );
              assert.ok(
                header.content.right <= header.action.x + 0.1,
                "Content and actions form separate columns",
              );
            } else {
              assert.ok(
                header.action.y >= header.content.bottom,
                "Headers without space for both columns move actions below content",
              );
            }
          }
          assert.equal(
            measurements.otpPanels.length,
            2,
            "Both verification panels must exist",
          );
          assert.deepEqual(
            measurements.otpPanels.map((panel) => panel.length),
            [6, 8],
            "Both code lengths are demonstrated",
          );
          for (const panel of measurements.otpPanels) {
            assert.deepEqual(
              panel.separators,
              ["-"],
              "OTP groups have one visible connecting hyphen",
            );
            assert.deepEqual(
              panel.groupLengths,
              [panel.length / 2, panel.length / 2],
              "Verification groups match the six/eight digit input length",
            );
            assert.ok(
              Math.abs(panel.first.x - panel.button.x) < 0.1 &&
                Math.abs(panel.last.right - panel.button.right) < 0.1,
              "OTP outer edges align with the action",
            );
            assert.ok(
              panel.digits.every((d) => d.font <= d.height - 2),
              "Digits and inherited caret fit shrinking square slots",
            );
          }
          assert.ok(
            measurements.cards.length >= 3,
            "Include the no-icon/action specimen",
          );
          assert.ok(
            measurements.fields.length > 0,
            "Labeled field specimen must exist",
          );
          assert.ok(
            measurements.footerActions,
            "Preview must render current footerActions API, not stale dist",
          );
          for (const slot of measurements.slots) {
            assert.ok(
              slot.width > 0 && Math.abs(slot.width - slot.height) < 0.1,
              "OTP must be square",
            );
            assert.ok(
              slot.width <= (slot.size === "lg" ? 48 : 32) + 0.1,
              "OTP must not exceed its size",
            );
          }
          for (const card of measurements.cards) {
            assert.equal(
              card.display,
              "grid",
              "Preview must render current source layout",
            );
            assert.ok(
              Math.abs(card.title.x - card.metric.x) < 0.1,
              "Title/body edges must match",
            );
            if (card.action)
              assert.ok(
                card.title.right <= card.action.x + 0.1,
                "Title/actions must not overlap",
              );
          }
          if (width === 390)
            for (const field of measurements.fields)
              if (field.label && field.value)
                assert.ok(
                  field.value.y >= field.label.bottom - 0.1,
                  "Phone labeled fields must stack",
                );
          if (measurements.headingOverflow.length)
            await page
              .locator("#c-结构件族")
              .screenshot({ path: resolve(out, "heading-failure.png") });
          assert.deepEqual(
            measurements.headingOverflow,
            [],
            "Specimen headings must fit",
          );
          result.status = "passed";
        }
  }
  assert.deepEqual(errors, [], "No uncaught browser errors");
  await page.setViewportSize({ width: 1579, height: 893 });
  await page.evaluate(() => {
    document.documentElement.className = "vx-font-default density-default";
  });
  for (const id of ["c-InputOTP", "c-Field", "c-MetricListCard", "c-Table"]) {
    const section = page.locator(`#${id}`);
    await section.scrollIntoViewIfNeeded();
    await section.screenshot({ path: resolve(out, `${id}.png`) });
  }
  report.status = "passed";
  console.log(`Composition acceptance: ${report.cases.length} cases passed`);
} catch (error) {
  report.status = "failed";
  report.error = String(error);
  throw error;
} finally {
  await saveReport(report);
  await browser.close();
}
