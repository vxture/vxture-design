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
  (["Button", "FileTrigger", "Toggle"].includes(tag) &&
    value === "icon-default");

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
  function captureDefault(node) {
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
  }
  function captureEntry(node) {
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
  }
  function isSpecification(parent) {
    if (!ts.isJsxElement(parent)) return false;
    return parent.openingElement.attributes.properties.some((a) => {
      if (!ts.isJsxAttribute(a)) return false;
      const name = a.name.getText(sf);
      return (
        name === "specification" ||
        (name === "data-preview-purpose" &&
          a.initializer?.getText(sf) === '"specification"')
      );
    });
  }
  function entryName(parent) {
    if (!ts.isObjectLiteralExpression(parent)) return null;
    const property = parent.properties.find(
      (p) =>
        ts.isPropertyAssignment(p) &&
        p.name.getText(sf) === "name" &&
        ts.isStringLiteral(p.initializer),
    );
    return property?.initializer.text ?? null;
  }
  function callContext(node) {
    let owner = "module",
      entry = null,
      specification = false,
      parent = node;
    while (parent) {
      if (isSpecification(parent)) specification = true;
      if (ts.isFunctionDeclaration(parent) && parent.name && owner === "module")
        owner = parent.name.text;
      entry ??= entryName(parent);
      parent = parent.parent;
    }
    return { owner, entry, specification };
  }
  function isApprovedEmbedded(tag, size, owner) {
    const approvedEmbedded =
      (file.endsWith("/InputGroup.tsx") && tag === "Button" && size === "xs") ||
      (file.endsWith("/Combobox.tsx") &&
        ["Button", "InputGroupButton"].includes(tag) &&
        size === "icon-xs") ||
      (file.endsWith("/ShellChrome.tsx") &&
        owner === "ShellUserPanelSections" &&
        tag === "Button" &&
        size === "icon-xs") ||
      (file.endsWith("/ShellHeaderParts.tsx") &&
        owner === "ShellAdminBadge" &&
        tag === "StatusBadge" &&
        size === "sm");
    return approvedEmbedded;
  }
  function hasOverride(
    tag,
    size,
    sizeNode,
    specification,
    approvedEmbedded,
    attr,
  ) {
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
    return regularSizeViolation;
  }
  function overridesTextRole(tag, attr, specification) {
    if (specification) return false;
    const roleComponents = new Set([
      "CardTitle",
      "CardDescription",
      "DialogTitle",
      "DialogDescription",
      "AlertDialogTitle",
      "AlertDialogDescription",
      "EmptyTitle",
      "EmptyDescription",
      "FieldLabel",
      "FieldDescription",
    ]);
    if (!roleComponents.has(tag)) return false;
    const classes = attr("className")?.initializer?.getText(sf) ?? "";
    return /\btext-(?:body|title|heading|label|display|code|xs|sm|base|lg|xl|[2-9]xl)(?:[-\s"}]|$)/.test(
      classes,
    );
  }
  function captureUse(node) {
    const tag = node.tagName.getText(sf);
    if (!/^[A-Z]/.test(tag)) return;
    const attrs = node.attributes.properties.filter(ts.isJsxAttribute);
    const attr = (key) => attrs.find((a) => a.name.getText(sf) === key);
    const { owner, entry, specification } = callContext(node);
    const sizeNode = attr("size")?.initializer;
    const size =
      sizeNode && ts.isStringLiteral(sizeNode)
        ? sizeNode.text
        : (sizeNode?.getText(sf) ?? null);
    const approvedEmbedded = isApprovedEmbedded(tag, size, owner);
    // The verification action uses the documented access-gate Button size.
    const verificationAction =
      file === "packages/design-preview/src/preview/registry.tsx" &&
      owner === "InputOTPDemo" &&
      tag === "Button" &&
      size === "xl" &&
      !attr("variant");
    const regularSizeViolation = hasOverride(
      tag,
      size,
      sizeNode,
      specification,
      approvedEmbedded || verificationAction,
      attr,
    );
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
      regularSizeViolation:
        regularSizeViolation || overridesTextRole(tag, attr, specification),
      approvedEmbeddedException: approvedEmbedded ? "E03" : null,
    });
  }
  function visit(node) {
    captureDefault(node);
    captureEntry(node);
    if (ts.isJsxOpeningElement(node) || ts.isJsxSelfClosingElement(node))
      captureUse(node);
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
  assert.equal(
    inspect(
      '<CardTitle className="text-title-lg"/>',
      "packages/design-preview/bad-title.tsx",
    ).uses[0].regularSizeViolation,
    true,
  );
  assert.equal(
    inspect(
      '<CardTitle className="truncate"/>',
      "packages/design-preview/default-title.tsx",
    ).uses[0].regularSizeViolation,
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
