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
  await page.evaluate(() => document.fonts.ready);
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
              ].map((e) => ({
                ...rect(e),
                radius: getComputedStyle(e).borderRadius,
              })),
              otpPanels: [
                ...document.querySelectorAll("[data-slot=otp-example-card]"),
              ].map((card) => {
                const slots = [
                  ...card.querySelectorAll("[data-slot=input-otp-slot]"),
                ];
                return {
                  length: Number(card.dataset.otpLength),
                  width: rect(card).width,
                  titleFont: parseFloat(
                    getComputedStyle(
                      card.querySelector('[data-slot="section-header"] h3'),
                    ).fontSize,
                  ),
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
              cardHeadings: [
                ...document.querySelectorAll(
                  '#c-MetricListCard article header, #c-PanelCard [data-slot="header-content"]',
                ),
              ].flatMap((header) => {
                const icon = header.querySelector(
                  ":scope > svg, :scope > [aria-hidden] > svg",
                );
                const title = header.querySelector("h3, span.truncate");
                const description = header.querySelector(
                  "p, span.truncate:nth-of-type(2)",
                );
                if (!icon) return [];
                const actions = header.parentElement.querySelector(
                  '[data-slot="header-actions"]',
                );
                const firstRowAction =
                  actions && getComputedStyle(actions).gridColumnStart === "2";
                return {
                  action: firstRowAction ? rect(actions) : null,
                  title: rect(title),
                  icon: rect(icon),
                  description: description ? rect(description) : null,
                  font: parseFloat(getComputedStyle(title).fontSize),
                  descriptionFont: description
                    ? parseFloat(getComputedStyle(description).fontSize)
                    : null,
                  rowGap: parseFloat(getComputedStyle(header).rowGap),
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
              listCardIcons: [
                ...document.querySelectorAll(
                  "#c-ListCard [data-slot=list-card-icon]",
                ),
              ].map(rect),
              headerActions: [
                ...document.querySelectorAll(
                  '[id="c-结构件族"] :is([data-slot="section-header"], [data-slot="view-header"])',
                ),
              ].flatMap((e) => {
                const action = e.querySelector('[data-slot="header-actions"]');
                if (action?.querySelectorAll("button").length !== 2) return [];
                const title = e.querySelector("h1,h2,h3,h4");
                const content = e.querySelector('[data-slot="header-content"]');
                const copy = e.querySelector('[data-slot="header-copy"]');
                const layout = e.querySelector('[data-slot="header-layout"]');
                const icon = content.querySelector(
                  ':scope > [aria-hidden="true"]',
                );
                const description = copy.querySelector(":scope > p");
                return [
                  {
                    text: title.textContent,
                    root: rect(e),
                    inline: getComputedStyle(action).gridColumnStart === "2",
                    inlineThreshold:
                      24 *
                      parseFloat(
                        getComputedStyle(document.documentElement).fontSize,
                      ),
                    rowGap: parseFloat(getComputedStyle(layout).rowGap),
                    actionMargin: parseFloat(
                      getComputedStyle(action).marginTop,
                    ),
                    layout: rect(layout),
                    paddingTop: parseFloat(getComputedStyle(e).paddingTop),
                    content: rect(content),
                    title: rect(title),
                    icon: icon ? rect(icon) : null,
                    description: description ? rect(description) : null,
                    action: rect(action),
                    buttons: [...action.querySelectorAll("button")].map(rect),
                  },
                ];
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
          assert.equal(measurements.listCardIcons.length, 2);
          assert.ok(
            measurements.listCardIcons.every(
              (icon) => icon.width === 24 && icon.height === 24,
            ),
          );
          assert.equal(
            measurements.headerActions.length,
            13,
            "All heading and local title action specimens must exist",
          );
          for (const header of measurements.headerActions) {
            const near = (a, b) => Math.abs(a - b) < 0.1;
            const center = (box) => box.y + box.height / 2;
            const { text, content, action, title, icon, description, layout } =
              header;
            assert.ok(
              near(action.right, layout.right),
              text + ": actions end at the right edge",
            );
            assert.ok(near(layout.y - header.root.y, header.paddingTop));
            assert.ok(header.paddingTop > 0);
            if (icon)
              assert.ok(
                near(center(icon), center(title)),
                text + ": icon centers on the title row",
              );
            else
              assert.ok(
                near(title.x, header.root.x),
                text + ": title starts at the left edge",
              );
            if (description)
              assert.ok(
                near(description.x, title.x),
                text + ": description starts under the title",
              );

            assert.equal(header.inline, layout.width >= header.inlineThreshold);
            if (header.inline) {
              assert.ok(
                near(center(action), center(title)),
                text + ": actions center on the title row",
              );
              assert.ok(
                content.right <= action.x + 0.1,
                text + ": title and actions form separate columns",
              );
            } else {
              assert.ok(
                near(
                  action.y - content.bottom,
                  header.rowGap + header.actionMargin,
                ),
                text +
                  ": actions wrap below the content with one consistent gap",
              );
            }
            for (const button of header.buttons)
              assert.ok(
                near(center(button), center(action)),
                text + ": action buttons share a vertical center",
              );
          }
          const headingIcons = measurements.headerActions
            .slice(0, 8)
            .map(({ icon }) => [icon.width, icon.height]);
          const headingSizes = [32, 24, 20, 20];
          assert.deepEqual(
            headingIcons,
            headingSizes.flatMap((size) => [
              [size, size],
              [size, size],
            ]),
            "Each heading uses the same icon size with or without a description",
          );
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
          const [six, eight] = measurements.otpPanels;
          if (width >= 853) {
            assert.ok(eight.width > six.width);
            assert.ok(
              [...six.digits, ...eight.digits].every(
                (digit) => digit.height === 56,
              ),
            );
          }
          assert.equal(six.titleFont, eight.titleFont);
          if (font === "default") assert.equal(six.titleFont, 18);
          assert.ok(
            [...six.digits, ...eight.digits].every(
              (digit) =>
                Math.abs(digit.height - six.digits[0].height) < 0.1 &&
                Math.abs(digit.font - six.digits[0].font) < 0.1,
            ),
            "Six and eight digit panels use the same slots and digit size",
          );
          for (const panel of measurements.otpPanels) {
            assert.equal(
              panel.button.height,
              48,
              "Verification uses the 48px access-gate button",
            );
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
              slot.width <= 56.1,
              "OTP must not exceed the 56px control token",
            );
            assert.equal(slot.radius, "6px");
          }
          assert.ok(measurements.cardHeadings.length >= 4);
          for (const {
            title,
            icon,
            description,
            font,
            descriptionFont,
          } of measurements.cardHeadings) {
            assert.ok(
              Math.abs(title.y + title.height / 2 - icon.y - icon.height / 2) <
                0.1,
            );
            if (description) {
              assert.ok(descriptionFont < font);
              assert.ok(Math.abs(title.x - description.x) < 0.1);
              assert.ok(description.y >= title.bottom);
            }
          }
          const descriptionGaps = measurements.cardHeadings
            .filter(({ description }) => description)
            .map(({ title, icon, action, description, rowGap }) => ({
              measured:
                description.y -
                Math.max(
                  title.bottom,
                  icon.bottom,
                  action?.bottom ?? -Infinity,
                ),
              rowGap,
            }));
          assert.equal(descriptionGaps.length, 2);
          assert.ok(
            descriptionGaps.every(
              ({ measured, rowGap }) => Math.abs(measured - rowGap) < 0.1,
            ),
            "Card descriptions follow the taller item in the title row with the shared gap",
          );
          assert.equal(descriptionGaps[0].rowGap, descriptionGaps[1].rowGap);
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
  const wordmarks = await page
    .locator("[data-header-example] .vx-identity-brand > .vx-header-wordmark")
    .evaluateAll((marks) =>
      marks.map((mark) => ({
        example: mark.closest("[data-header-example]").dataset.headerExample,
        size: getComputedStyle(mark).fontSize,
        control: getComputedStyle(mark.parentElement).blockSize,
        artwork: getComputedStyle(mark.parentElement.querySelector("img"))
          .inlineSize,
      })),
    );
  assert.deepEqual(wordmarks, [
    { example: "gate", size: "24px", control: "32px", artwork: "24px" },
    { example: "gate", size: "24px", control: "32px", artwork: "24px" },
    { example: "product", size: "18px", control: "32px", artwork: "24px" },
    { example: "management", size: "24px", control: "32px", artwork: "24px" },
  ]);
  report.headerWordmarks = wordmarks;
  for (const id of [
    "c-InputOTP",
    "c-Field",
    "c-MetricListCard",
    "c-PanelCard",
    "c-ListCard",
    "c-结构件族",
    "c-Table",
  ]) {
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
