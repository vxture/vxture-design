/** Regression matrix for shell identity, legend emphasis and quiet menu headings. */
import assert from "node:assert/strict";
import { resolve } from "node:path";
import {
  createAcceptanceRun,
  createAcceptancePage,
} from "./browser-harness.mjs";
const out = resolve("output/playwright/presentation-feedback");
const { browser, fingerprint, saveReport } = await createAcceptanceRun(out);
const report = { status: "running", sourceDigest: fingerprint, cases: [] };
try {
  const { page, errors } = await createAcceptancePage(
    browser,
    "http://localhost:3060/pattern",
    1579,
    "#c-IdentityInfo",
  );
  await page
    .locator('#c-IdentityInfo [data-slot="user-info-standalone"] img')
    .first()
    .waitFor();
  await page.waitForFunction(() =>
    [...document.querySelectorAll("#c-IdentityInfo img")].every(
      (image) => image.complete && image.naturalWidth > 0,
    ),
  );
  await page.waitForFunction(() => {
    const badges = [
      ...document.querySelectorAll('[data-slot="account-marker"] img'),
    ];
    return (
      badges.length === 1 &&
      badges.every((image) => image.complete && image.naturalWidth > 0)
    );
  });
  for (const width of [390, 853, 1579])
    for (const density of ["compact", "default", "comfortable"])
      for (const font of ["small", "default", "large"]) {
        await page.setViewportSize({ width, height: 893 });
        await page.evaluate(
          ({ density, font }) => {
            const r = document.documentElement;
            for (const c of [...r.classList])
              if (c.startsWith("density-") || c.startsWith("vx-font-"))
                r.classList.remove(c);
            r.classList.add(`density-${density}`, `vx-font-${font}`);
          },
          { density, font },
        );
        await page.evaluate(async () => {
          await document.fonts.ready;
          await new Promise((resolve) =>
            requestAnimationFrame(() => requestAnimationFrame(resolve)),
          );
        });
        const measurements = await page.evaluate(() => {
          const rect = (e) => {
            const r = e.getBoundingClientRect();
            return {
              x: r.x,
              y: r.y,
              w: r.width,
              h: r.height,
              b: r.bottom,
              right: r.right,
            };
          };
          const p = document.querySelector("#c-IdentityInfo p.text-body");
          const baseline = document.createElement("p");
          baseline.className = p.className;
          baseline.textContent = "Tenant and User stay aligned.";
          p.parentElement.append(baseline);
          baseline.style.width = "max-content";
          baseline.style.position = "absolute";
          baseline.style.visibility = "hidden";
          const identities = [
            ...document.querySelectorAll(
              '#c-IdentityInfo [data-slot$="-info-inline"]',
            ),
          ].map((e) => {
            const probe = baseline.cloneNode(false);
            probe.append(
              document.createTextNode("A "),
              e.cloneNode(true),
              document.createTextNode(" B"),
            );
            p.parentElement.append(probe);
            const probeHeight = rect(probe).h;
            probe.replaceChildren(document.createTextNode("A B"));
            const plainHeight = rect(probe).h;
            probe.remove();
            return {
              root: rect(e),
              mark: rect(e.querySelector('[data-slot="identity-mark"] > span')),
              parent: rect(e.parentElement),
              line: Number.parseFloat(
                getComputedStyle(e.parentElement).lineHeight,
              ),
              probeHeight,
              plainHeight,
              font: getComputedStyle(
                e.querySelector('[data-slot="identity-name"]'),
              ).fontSize,
              parentFont: getComputedStyle(e.parentElement).fontSize,
            };
          });
          const standalone = [
            ...document.querySelectorAll(
              '#c-IdentityInfo [data-identity-mode="standalone"]',
            ),
          ].map((e) => ({
            root: rect(e),
            parent: rect(e.parentElement),
            mark: rect(e.querySelector('[data-slot="identity-mark"]')),
            name: Number.parseFloat(
              getComputedStyle(e.querySelector('[data-slot="identity-name"]'))
                .fontSize,
            ),
            secondary: Number.parseFloat(
              getComputedStyle(
                e.querySelector('[data-slot="identity-secondary"]'),
              ).fontSize,
            ),
            text: e.textContent.trim(),
            interactive: e.tagName === "A",
          }));
          const defaultAvatars = [
            ...document.querySelectorAll(
              '#c-IdentityInfo [data-mark-mode="image"] [data-slot="avatar-default"]',
            ),
          ].map((e) => ({
            state: e.dataset.presence,
            color: getComputedStyle(e).color,
            frame: rect(e.closest('[data-slot="identity-mark"]')),
            art: rect(e),
          }));
          const systemMarks = [
            ...document.querySelectorAll(
              '#c-IdentityInfo [data-mark-mode="icon"]',
            ),
          ].map((e) => ({
            images: e.querySelectorAll('img,[data-slot="avatar-default"]')
              .length,
            text: e.textContent.trim(),
            icons: e.querySelectorAll("svg").length,
          }));
          const images = [
            ...document.querySelectorAll(
              '#c-IdentityInfo [data-slot="identity-mark"] img',
            ),
          ].map((image) => ({
            frame: rect(image.closest('[data-slot="identity-mark"]')),
            image: rect(image),
            fit: getComputedStyle(image).objectFit,
            padding: getComputedStyle(image.parentElement).padding,
            loaded: image.complete && image.naturalWidth > 0,
          }));
          const truncation = [
            ...document.querySelectorAll(
              '#c-IdentityInfo [data-identity-mode="standalone"] [data-slot="identity-name"],#c-ShellPanel [data-slot="shell-panel-header"] [data-slot="identity-name"]',
            ),
          ].map((e) => {
            const oldText = e.textContent,
              oldTitle = e.getAttribute("title");
            const longName =
              "Very long organization and user name for a single truncated title ".repeat(
                3,
              );
            e.textContent = longName;
            const css = getComputedStyle(e),
              box = rect(e),
              aside = e.nextElementSibling;
            const result = {
              overflow: css.textOverflow,
              whiteSpace: css.whiteSpace,
              clipped: css.overflow,
              scroll: e.scrollWidth,
              width: e.clientWidth,
              height: box.h,
              line: parseFloat(css.lineHeight),
              fullHover: oldTitle === oldText,
              asideOverlap: aside ? box.right > rect(aside).x + 0.1 : false,
            };
            e.textContent = oldText;
            return result;
          });
          const panelNames = [
            ...document.querySelectorAll(
              '#c-ShellPanel [data-slot="shell-panel-header"] [data-slot="identity-name"]',
            ),
          ].map((e) => ({
            font: parseFloat(getComputedStyle(e).fontSize),
            weight: getComputedStyle(e).fontWeight,
          }));
          const panelSupporting = [
            ...document.querySelectorAll(
              '#c-ShellPanel [data-slot="shell-panel-header"] [data-slot="identity-secondary"]',
            ),
          ].map((e) => parseFloat(getComputedStyle(e).fontSize));
          const resourceHeaders = [
            ...document.querySelectorAll(
              '[data-resource-panel-mode] [data-slot="shell-panel-header"]',
            ),
          ].map((e) => ({
            logo: e.querySelector("img") ? rect(e.querySelector("img")) : null,
            title: getComputedStyle(
              e.querySelector('[data-slot="identity-name"]'),
            ).fontSize,
            secondary: getComputedStyle(
              e.querySelector('[data-slot="identity-secondary"]'),
            ).fontSize,
          }));
          const resourceActions = [
            ...document.querySelectorAll("[data-resource-panel-mode]"),
          ].map((example) => {
            const panel = example.querySelector('[data-slot="resource-panel"]');
            const labels = ["应用中心", "租户信息", "切换租户"];
            return [...panel.querySelectorAll("a,button")].flatMap((row) => {
              const [title, description] = row.children[1]?.children ?? [];
              if (!labels.includes(title?.textContent)) return [];
              return [
                {
                  label: title.textContent,
                  description: description?.textContent,
                  textOffset: rect(title).x - rect(row).x,
                  height: rect(row).h,
                  padding: getComputedStyle(row).padding,
                  gap: getComputedStyle(row).gap,
                  target: row.getAttribute("target"),
                  rel: row.getAttribute("rel"),
                  icons: [...row.querySelectorAll("svg")].map((icon) => ({
                    color: getComputedStyle(icon).color,
                    width: rect(icon).w,
                    glyph: icon.innerHTML,
                  })),
                },
              ];
            });
          });
          const base = rect(baseline);
          baseline.remove();
          const donut = document.querySelector('[data-chart-layout="donut"]');
          const legend = donut.querySelector('[data-slot="donut-legend"]');
          const scope = document.querySelector('[data-slot="scope-primary"]');
          const group = document.querySelector(
            '[role="toolbar"][aria-label="主题与语言工具"]',
          );
          return {
            identities,
            resourceHeaders,
            panelNames,
            truncation,
            panelSupporting,
            resourceActions,
            standalone,
            images,
            defaultAvatars,
            systemMarks,
            presence: [
              ...document.querySelectorAll('[data-slot="user-presence"]'),
            ].map(rect),
            baseline: base.h,
            donut: {
              plot: rect(donut.querySelector("svg")),
              legend: rect(legend),
              rows: [...legend.querySelectorAll("button")].map(rect),
            },
            toolbox: {
              rect: rect(group),
              gap: getComputedStyle(group).gap,
              buttons: [...group.querySelectorAll("button")].map(rect),
              icons: [...group.querySelectorAll("button svg")].map(rect),
            },
            scope: {
              primary: getComputedStyle(scope).fontWeight,
              secondary: getComputedStyle(
                document.querySelector('[data-slot="scope-secondary"]'),
              ).fontWeight,
            },
            markers: [
              ...document.querySelectorAll(
                '[data-slot="account-marker-slots"]',
              ),
            ].map((e) => ({
              count: e.children.length,
              lead: {
                hidden: e.previousElementSibling?.getAttribute("aria-hidden"),
                empty: e.previousElementSibling?.childElementCount === 0,
              },
              field: rect(
                e
                  .closest("#c-ShellPanel")
                  .querySelector('button[aria-label="语言"]'),
              ),
              rect: rect(e),
              scroll: e.scrollWidth,
              gap: parseFloat(getComputedStyle(e).columnGap),
              items: [...e.children].map(rect),
              images: [...e.querySelectorAll("img")].map((image) => ({
                rect: rect(image),
                frame: rect(image.closest('[data-slot="account-marker"]')),
                loaded: image.complete && image.naturalWidth > 0,
                fit: getComputedStyle(image).objectFit,
                padding: getComputedStyle(image.parentElement).padding,
                radius: getComputedStyle(image.parentElement).borderRadius,
              })),
              imageIcons: e.querySelectorAll('[data-slot="account-marker"] svg')
                .length,
              placeholders: [
                ...e.querySelectorAll(
                  '[data-slot="account-marker-placeholder"]',
                ),
              ].map((slot) => {
                const artwork = slot.querySelector(
                  '[data-slot="account-marker-placeholder-artwork"]',
                );
                const style = getComputedStyle(artwork);
                return {
                  rect: rect(slot),
                  artwork: rect(artwork),
                  glyph: artwork.querySelector("svg").innerHTML,
                  hidden: slot.getAttribute("aria-hidden"),
                  title: slot.title,
                  fill: style.backgroundColor,
                  border: style.borderTopWidth,
                  radius: style.borderRadius,
                };
              }),
            })),
          };
        });
        report.cases.push({ width, density, font, measurements });
        assert.equal(
          measurements.standalone.length,
          4,
          "Tenant, custom AI image and online/offline users use standalone mode",
        );
        for (const identity of measurements.standalone) {
          assert.equal(identity.mark.w, 48);
          assert.equal(identity.mark.h, 48);
          assert.equal(
            identity.name,
            { small: 14, default: 16, large: 18 }[font],
          );
          assert.equal(
            identity.secondary,
            { small: 12, default: 12, large: 14 }[font],
          );
          assert.ok(
            identity.root.w <= identity.parent.w + 1 &&
              identity.root.w < identity.parent.w - 8,
            "Standalone summaries fit content instead of stretching across their column",
          );
          assert.ok(
            identity.interactive,
            "Example destinations link the complete summary",
          );
        }
        assert.ok(
          measurements.images.length >= 4,
          "Uploaded logo/avatar examples exist in both modes",
        );
        for (const image of measurements.images) {
          assert.ok(image.loaded);
          assert.equal(image.fit, "cover");
          assert.equal(image.padding, "0px");
          assert.ok(
            Math.abs(image.frame.w - image.image.w) < 0.1 &&
              Math.abs(image.frame.h - image.image.h) < 0.1,
            "Uploaded images fill every pixel of their frame without inset padding",
          );
        }
        assert.ok(
          measurements.defaultAvatars.length >= 2,
          "Default user artwork appears in standalone and inline image mode",
        );
        assert.ok(
          measurements.defaultAvatars.every(
            (a) =>
              ["online", "offline"].includes(a.state) &&
              Math.abs(a.frame.w - a.art.w) < 0.1 &&
              Math.abs(a.frame.h - a.art.h) < 0.1,
          ),
        );
        assert.deepEqual(
          [...new Set(measurements.defaultAvatars.map((a) => a.state))].sort(
            (a, b) => a.localeCompare(b),
          ),
          ["offline", "online"],
          "Both default-avatar presence palettes are shown",
        );
        assert.notEqual(
          measurements.defaultAvatars.find((a) => a.state === "online").color,
          measurements.defaultAvatars.find((a) => a.state === "offline").color,
          "Presence colors remain distinct in every theme/font mode",
        );
        assert.ok(
          measurements.systemMarks.length >= 2 &&
            measurements.systemMarks.every(
              (m) => m.images === 0 && m.text === "" && m.icons === 1,
            ),
          "System icon mode never falls back to initials or uploaded avatars",
        );
        assert.ok(
          measurements.truncation.length >= 7 &&
            measurements.truncation.every(
              (t) =>
                t.overflow === "ellipsis" &&
                t.whiteSpace === "nowrap" &&
                t.clipped === "hidden" &&
                t.scroll > t.width &&
                t.height <= t.line + 0.2 &&
                t.fullHover &&
                !t.asideOverlap,
            ),
          "Shared identity titles ellipsize on one line, keep full hover text and reserve badge space",
        );
        assert.equal(
          measurements.panelNames.length,
          3,
          "Management/product/user headers share one copy recipe",
        );
        assert.ok(
          measurements.panelNames.every(
            (n) =>
              n.font === { small: 14, default: 16, large: 18 }[font] &&
              Number(n.weight) >= 600,
          ),
        );
        assert.ok(
          measurements.panelSupporting.length === 3 &&
            measurements.panelSupporting.every(
              (n) => n === { small: 12, default: 12, large: 14 }[font],
            ),
        );
        assert.ok(
          measurements.resourceHeaders.length >= 2 &&
            measurements.resourceHeaders.every(
              (h) =>
                h.logo &&
                h.logo.w === 48 &&
                h.logo.h === 48 &&
                parseFloat(h.title) ===
                  { small: 14, default: 16, large: 18 }[font] &&
                parseFloat(h.secondary) ===
                  { small: 12, default: 12, large: 14 }[font],
            ),
          "Both resource-panel headers use personalized logos and shared identity typography",
        );
        const [management, product] = measurements.resourceActions;
        assert.deepEqual(
          management.map((row) => row.label),
          ["租户信息", "切换租户"],
        );
        assert.deepEqual(
          product.map((row) => row.label),
          ["应用中心", "租户信息", "切换租户"],
        );
        for (const actions of [management, product]) {
          const switcher = actions.at(-1);
          assert.equal(switcher.description, "选择租户及其工作空间");
          assert.equal(switcher.target, null);
          assert.equal(switcher.icons.length, 2);
          for (const link of actions.slice(0, -1)) {
            assert.equal(
              link.description,
              link.label === "应用中心" ? "查看可用应用" : "查看租户资料与认证",
            );
            assert.equal(link.target, "_blank");
            assert.equal(link.rel, "noreferrer noopener");
            assert.equal(link.height, switcher.height);
            assert.equal(link.textOffset, switcher.textOffset);
            assert.equal(link.padding, switcher.padding);
            assert.equal(link.gap, switcher.gap);
            assert.equal(link.icons.length, 2);
            assert.deepEqual(
              link.icons.map(({ color, width }) => [color, width]),
              switcher.icons.map(({ color, width }) => [color, width]),
            );
            assert.notEqual(
              link.icons.at(-1).glyph,
              switcher.icons.at(-1).glyph,
            );
          }
        }
        for (const identity of measurements.identities) {
          assert.equal(identity.font, identity.parentFont);
          assert.ok(Math.abs(identity.mark.h - identity.line) < 1.1);
          assert.ok(
            identity.mark.y >= identity.root.y - 1 &&
              identity.mark.b <= identity.root.b + 1,
            "Line-height mark remains aligned to the surrounding text",
          );
          assert.ok(
            Math.abs(identity.probeHeight - identity.plainHeight) <= 1,
            "Inline identity does not grow the paragraph line",
          );
        }
        assert.ok(
          measurements.donut.plot.w >= 128,
          "Donut gets a legible plot area",
        );
        assert.ok(
          measurements.donut.legend.w <= 320,
          "Legend does not span the whole page",
        );
        assert.ok(
          Number(measurements.scope.primary) >
            Number(measurements.scope.secondary),
        );
        assert.equal(measurements.markers.length, 1);
        for (const slots of measurements.markers) {
          assert.deepEqual(slots.lead, { hidden: "true", empty: true });
          assert.equal(slots.count, 5);
          const first = slots.items[0];
          const last = slots.items.at(-1);
          assert.ok(
            Math.abs(first.x - slots.field.x) < 0.2 &&
              Math.abs(last.right - slots.field.right) < 0.2,
            "Badge edges align with both edges of the language field",
          );
          assert.ok(
            slots.items.every((item) => Math.abs(item.y - first.y) < 0.2),
            "All five positions stay in one row at supported panel widths",
          );
          const gaps = slots.items
            .slice(1)
            .map((item, index) => item.x - slots.items[index].right);
          assert.ok(
            gaps[0] > slots.gap &&
              gaps.every((gap) => Math.abs(gap - gaps[0]) < 0.2),
            "Space between badges is distributed evenly across the field width",
          );
          assert.ok(slots.scroll <= slots.rect.w + 1);
          assert.equal(
            slots.imageIcons,
            0,
            "Loaded badge artwork fills its image frame",
          );
          assert.equal(slots.placeholders.length, 4);
          for (const placeholder of slots.placeholders) {
            assert.equal(placeholder.rect.w, 32);
            assert.equal(placeholder.rect.h, 32);
            assert.equal(placeholder.artwork.w, 20);
            assert.equal(placeholder.artwork.h, 20);
            assert.equal(placeholder.artwork.x - placeholder.rect.x, 6);
            assert.equal(placeholder.artwork.y - placeholder.rect.y, 6);
            assert.ok(placeholder.glyph.length > 0);
            assert.equal(placeholder.glyph, slots.placeholders[0].glyph);
            assert.equal(placeholder.hidden, "true");
            assert.equal(placeholder.title, "空徽章位");
            assert.notEqual(placeholder.fill, "rgba(0, 0, 0, 0)");
            assert.equal(placeholder.border, "0px");
            assert.ok(parseFloat(placeholder.radius) >= 10);
          }
          assert.equal(slots.images.length, 1);
          for (const image of slots.images) {
            assert.ok(image.loaded);
            assert.equal(image.frame.w, 32);
            assert.equal(image.frame.h, 32);
            assert.ok(
              Math.abs(image.rect.w - image.frame.w) < 0.1 &&
                Math.abs(image.rect.h - image.frame.h) < 0.1,
            );
            assert.equal(image.fit, "cover");
            assert.equal(image.padding, "0px");
            assert.equal(
              image.radius,
              "0px",
              "Artwork keeps its own silhouette",
            );
          }
        }
        assert.ok(measurements.presence.length > 0);
        for (const dot of measurements.presence)
          assert.ok(dot.w >= 8 && dot.h >= 8);
        assert.ok(Number.parseFloat(measurements.toolbox.gap) <= 4.1);
        assert.ok(
          measurements.toolbox.buttons.every(
            (r) => Math.abs(r.w - 32) < 0.1 && Math.abs(r.h - 32) < 0.1,
          ),
        );
        assert.ok(
          measurements.toolbox.icons.every(
            (r) => Math.abs(r.w - 16) < 0.1 && Math.abs(r.h - 16) < 0.1,
          ),
        );
        const legend = page.locator(
          '[data-chart-layout="donut"] [data-slot="donut-legend"]',
        );
        await legend.scrollIntoViewIfNeeded();
        await page.mouse.move(0, 0);
        await page.waitForTimeout(250);
        const snapshot = () =>
          legend.locator("button").evaluateAll((rows) =>
            rows.map((row) => {
              const r = row.getBoundingClientRect();
              const value = row.querySelector('[data-slot="donut-value"]');
              return {
                y: r.y + window.scrollY,
                h: r.height,
                width: value.getBoundingClientRect().width,
              };
            }),
          );
        const before = await snapshot();
        await legend.locator("button").first().hover();
        await page.waitForTimeout(250);
        const after = await snapshot();
        measurements.hover = { before, after };
        assert.ok(
          after.every(
            (r, i) =>
              Math.abs(r.y - before[i].y) < 0.1 &&
              Math.abs(r.h - before[i].h) < 0.1,
          ),
          "Hover keeps row positions",
        );
        assert.ok(after[0].width > before[0].width * 1.05);
        assert.ok(
          after
            .slice(1)
            .every((r, i) => Math.abs(r.width - before[i + 1].width) < 0.1),
        );
        await legend.locator("button").nth(2).hover();
        await page.waitForTimeout(250);
        const unknown = await snapshot();
        assert.ok(Math.abs(unknown[2].width - before[2].width) < 0.1);
      }
  await page.evaluate(() => {
    document.documentElement.className = "vx-font-default density-default";
  });
  await page.setViewportSize({ width: 1579, height: 893 });
  for (const mode of ["management", "product"]) {
    const panel = page.locator(
      `[data-resource-panel-mode="${mode}"] [data-slot="resource-panel"]`,
    );
    await panel.getByRole("button", { name: /^切换租户/ }).click();
    const picker = page.getByRole("dialog", { name: "切换租户与工作空间" });
    await picker.waitFor();
    await page.keyboard.press("Escape");
    await picker.waitFor({ state: "hidden" });
  }
  const toolGroup = page.getByRole("toolbar", { name: "主题与语言工具" });
  await toolGroup.hover();
  await page.waitForFunction(() => {
    const group = document.querySelector(
      '[role="toolbar"][aria-label="主题与语言工具"]',
    );
    return (
      group?.matches(":hover") &&
      getComputedStyle(group).backgroundColor !== "rgba(0, 0, 0, 0)"
    );
  });
  const toolBackground = await toolGroup.evaluate(
    (e) => getComputedStyle(e).backgroundColor,
  );
  assert.notEqual(toolBackground, "rgba(0, 0, 0, 0)");
  await page
    .getByRole("button", { name: "有组名的标准操作菜单", exact: true })
    .click();
  const named = page.getByRole("menu", {
    name: "有组名的标准操作菜单",
    exact: true,
  });
  await named.waitFor();
  const heading = await named
    .getByRole("group", { name: "访问", exact: true })
    .evaluate((e) => {
      const label = e.querySelector("[id]");
      const item = e.querySelector('[role="menuitem"]');
      return {
        label: getComputedStyle(label).fontWeight,
        labelX: label.getBoundingClientRect().x,
        itemX: item.getBoundingClientRect().x,
      };
    });
  assert.ok(Number(heading.label) <= 400);
  assert.ok(Math.abs(heading.labelX - heading.itemX) < 1);
  await named.screenshot({ path: resolve(out, "quiet-menu-headings.png") });
  await page.keyboard.press("Escape");
  for (const id of [
    "c-BarChart",
    "c-IdentityInfo",
    "c-ShellPanel",
    "c-ShellChrome",
  ]) {
    const section = page.locator("#" + id);
    if (await section.count())
      await section.screenshot({ path: resolve(out, id + ".png") });
  }
  const marker = page.locator('#c-ShellPanel [data-slot="account-marker"]');
  const placeholderArt = '[data-slot="account-marker-placeholder-artwork"]';
  const badgeUrl = await marker
    .locator("img")
    .evaluate((img) => img.currentSrc);
  await page.route(badgeUrl, (route) => route.abort());
  await page.reload({ waitUntil: "domcontentloaded" });
  await marker.locator(placeholderArt).waitFor();
  assert.equal(await marker.locator("img").count(), 0);
  assert.equal(
    await marker.locator(placeholderArt).innerHTML(),
    await page
      .locator(
        `#c-ShellPanel [data-slot="account-marker-placeholder"] ${placeholderArt}`,
      )
      .first()
      .innerHTML(),
    "A failed badge image displays the same circular badge placeholder as an empty slot",
  );
  assert.deepEqual(errors, []);
  report.status = "passed";
} catch (e) {
  report.status = "failed";
  report.error = String(e);
  throw e;
} finally {
  await saveReport(report);
  await browser.close();
}
