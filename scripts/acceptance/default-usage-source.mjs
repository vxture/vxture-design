/** Full JSX call-site inventory; regular preview controls must use their default size. */
import ts from "typescript";
import assert from "node:assert/strict";
import { readFile, readdir, mkdir, writeFile } from "node:fs/promises";
import { resolve } from "node:path";

const roots = [
  "packages/design-preview/src",
  "packages/design-ui/src/components",
  "packages/design-system/src/components",
];
const controls = new Map([
  ...[
    "Button",
    "ActionButton",
    "Input",
    "NativeSelect",
    "SelectTrigger",
    "SearchSelect",
    "SegmentedControl",
    "InputGroup",
    "Toggle",
    "ToggleGroup",
    "TabsList",
    "Textarea",
    "DatePicker",
    "FileTrigger",
    "Badge",
    "StatusBadge",
  ].map((name) => [name, "default"]),
  ["Spinner", "md"],
  ["DialogForm", "md"],
  ["InputGroupButton", "xs"],
]);
const isDefault = (tag, value) =>
  value === controls.get(tag) ||
  (["Button", "Toggle"].includes(tag) && value === "icon-default");

export function inspect(source, file) {
  const sf = ts.createSourceFile(
    file,
    source,
    ts.ScriptTarget.Latest,
    true,
    ts.ScriptKind.TSX,
  );
  const uses = [],
    entries = [],
    defaults = [];
  function visit(node) {
    if (
      ts.isBindingElement(node) &&
      node.initializer &&
      /^(size|variant|appearance|surface|plotHeight|width)$/.test(
        node.name.getText(sf),
      )
    ) {
      let p = node.parent;
      while (
        p &&
        !(
          ts.isFunctionDeclaration(p) ||
          ts.isFunctionExpression(p) ||
          ts.isArrowFunction(p)
        )
      )
        p = p.parent;
      defaults.push({
        file,
        line: sf.getLineAndCharacterOfPosition(node.getStart()).line + 1,
        component: p?.name?.getText(sf) ?? "anonymous/forwarded",
        property: node.name.getText(sf),
        value: node.initializer.getText(sf),
      });
    }
    if (ts.isObjectLiteralExpression(node)) {
      const values = new Map(
        node.properties
          .filter(ts.isPropertyAssignment)
          .map((p) => [p.name.getText(sf), p.initializer]),
      );
      if (
        values.has("render") &&
        values.has("layer") &&
        ts.isStringLiteral(values.get("name"))
      )
        entries.push(values.get("name").text);
    }
    if (ts.isJsxOpeningElement(node) || ts.isJsxSelfClosingElement(node)) {
      const tag = node.tagName.getText(sf);
      if (/^[A-Z]/.test(tag)) {
        const attrs = node.attributes.properties.filter(ts.isJsxAttribute);
        const attr = (key) => attrs.find((a) => a.name.getText(sf) === key);
        let owner = "module",
          entry = null,
          specification = false,
          parent = node;
        while (parent) {
          const opening = ts.isJsxElement(parent)
            ? parent.openingElement
            : null;
          if (
            opening?.attributes.properties.some(
              (a) =>
                ts.isJsxAttribute(a) &&
                (a.name.getText(sf) === "specification" ||
                  (a.name.getText(sf) === "data-preview-purpose" &&
                    a.initializer?.getText(sf) === '"specification"')),
            )
          )
            specification = true;
          if (
            ts.isFunctionDeclaration(parent) &&
            parent.name &&
            owner === "module"
          )
            owner = parent.name.text;
          if (ts.isObjectLiteralExpression(parent)) {
            const p = parent.properties.find(
              (p) =>
                ts.isPropertyAssignment(p) &&
                p.name.getText(sf) === "name" &&
                ts.isStringLiteral(p.initializer),
            );
            if (p && entry === null) entry = p.initializer.text;
          }
          parent = parent.parent;
        }
        const sizeNode = attr("size")?.initializer;
        const size =
          sizeNode && ts.isStringLiteral(sizeNode)
            ? sizeNode.text
            : (sizeNode?.getText(sf) ?? null);
        const approvedEmbedded =
          (file.endsWith("/InputGroup.tsx") &&
            tag === "Button" &&
            size === "xs") ||
          (file.endsWith("/Combobox.tsx") &&
            ["Button", "InputGroupButton"].includes(tag) &&
            size === "icon-xs") ||
          (file.endsWith("/ShellChrome.tsx") &&
            owner === "ShellUserPanelSections" &&
            tag === "Button" &&
            size === "icon-xs");
        const regularSizeViolationScope =
          file.includes("design-preview") ||
          (sizeNode && ts.isStringLiteral(sizeNode));
        const sizeOverride =
          regularSizeViolationScope &&
          controls.has(tag) &&
          size !== null &&
          !specification &&
          !approvedEmbedded &&
          !isDefault(tag, size);
        const geometryOverride =
          file.includes("design-preview") &&
          !specification &&
          ((tag === "Avatar" &&
            /\b(?:size-|h-(?:icon|media|badge|control)|w-(?:icon|media|badge|control))/.test(
              attr("className")?.initializer?.getText(sf) ?? "",
            )) ||
            (tag === "BarChart" &&
              attr("plotHeight") &&
              attr("plotHeight").initializer?.getText(sf) !== '"default"'));
        const regularSizeViolation = Boolean(sizeOverride || geometryOverride);
        uses.push({
          file,
          line: sf.getLineAndCharacterOfPosition(node.getStart()).line + 1,
          owner,
          entry,
          tag,
          size,
          variant: attr("variant")?.initializer?.getText(sf) ?? null,
          className: attr("className")?.initializer?.getText(sf) ?? null,
          style: attr("style")?.initializer?.getText(sf) ?? null,
          dimensions: Object.fromEntries(
            ["width", "height", "plotHeight", "surface", "appearance"].flatMap(
              (key) =>
                attr(key)
                  ? [[key, attr(key).initializer?.getText(sf) ?? "true"]]
                  : [],
            ),
          ),
          specification,
          regularSizeViolation,
          approvedEmbeddedException: approvedEmbedded ? "E03" : null,
        });
      }
    }
    ts.forEachChild(node, visit);
  }
  visit(sf);
  return { uses, entries, defaults };
}

async function main() {
  const files = [];
  async function walk(dir) {
    for (const e of await readdir(dir, { withFileTypes: true })) {
      const path = `${dir}/${e.name}`;
      if (e.isDirectory()) await walk(path);
      else if (e.name.endsWith(".tsx")) files.push(path);
    }
  }
  for (const root of roots) await walk(root);
  const policy = JSON.parse(
    await readFile("scripts/acceptance/default-usage-policy.json", "utf8"),
  );
  const report = {
    status: "running",
    files: files.length,
    uses: [],
    entries: [],
    componentDefaults: [],
    exceptionApprovals: policy.exceptions,
  };
  for (const file of files) {
    const result = inspect(await readFile(file, "utf8"), file);
    report.uses.push(...result.uses);
    report.componentDefaults.push(...result.defaults);
    if (file.endsWith("/registry.tsx")) report.entries.push(...result.entries);
  }
  assert.ok(report.files > 100 && report.entries.length > 90);
  assert.ok(
    policy.exceptions.every((e) =>
      ["approved_by_user", "not_an_exception"].includes(e.status),
    ),
    "Unapproved exceptions cannot be treated as compliance",
  );
  report.violations = report.uses.filter((u) => u.regularSizeViolation);
  report.status = report.violations.length ? "failed" : "passed";
  const out = resolve("output/playwright/default-usage");
  await mkdir(out, { recursive: true });
  await writeFile(
    resolve(out, "source.json"),
    JSON.stringify(report, null, 2) + "\n",
  );
  assert.equal(
    inspect('<Button size="sm"/>', "packages/design-preview/bad.tsx").uses[0]
      .regularSizeViolation,
    true,
  );
  assert.equal(
    inspect(
      '<Row specification><Button size="sm"/></Row>',
      "packages/design-preview/spec.tsx",
    ).uses[1].regularSizeViolation,
    false,
  );
  assert.deepEqual(
    report.violations,
    [],
    "Non-default regular preview controls require an approved specification scope",
  );
  console.log(
    `Default usage: ${report.files} files, ${report.uses.length} call sites, ${report.entries.length} entries`,
  );
}
await main();
