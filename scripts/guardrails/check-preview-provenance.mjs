import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import ts from "typescript";

/** Parse metadata without evaluating the React registry or importing components. */
export function inspectRegistry(source) {
  const file = ts.createSourceFile(
    "registry.tsx",
    source,
    ts.ScriptTarget.Latest,
    true,
    ts.ScriptKind.TSX,
  );
  const entries = [];
  function visit(node) {
    if (ts.isObjectLiteralExpression(node)) {
      const props = Object.fromEntries(
        node.properties
          .filter(ts.isPropertyAssignment)
          .map((p) => [p.name.getText(file), p.initializer]),
      );
      if (props.name && props.layer && props.tags) {
        entries.push({
          name: props.name.text,
          layer: props.layer.text,
          tags: ts.isArrayLiteralExpression(props.tags)
            ? props.tags.elements.map((e) => e.text)
            : [],
          deviation: props.deviation?.text ?? "",
          covers:
            props.covers && ts.isArrayLiteralExpression(props.covers)
              ? props.covers.elements.map((e) => e.text)
              : [],
        });
      }
    }
    ts.forEachChild(node, visit);
  }
  visit(file);
  return entries;
}

export function assertProvenance(entries) {
  assert.ok(entries.length, "No preview metadata parsed");
  const names = new Set();
  const allowed = new Set([
    "shadcn/adapted",
    "shadcn/vxture",
    "vxture/component",
    "vxture/patterns",
  ]);
  for (const entry of entries) {
    assert.ok(
      entry.name && !names.has(entry.name),
      `Duplicate/missing preview name: ${entry.name}`,
    );
    names.add(entry.name);
    assert.ok(
      ["atom", "pattern", "pending"].includes(entry.layer),
      `Unknown layer: ${entry.name}`,
    );
    assert.ok(
      allowed.has(entry.tags.join("/")),
      `Ambiguous provenance: ${entry.name}: ${entry.tags.join("/")}`,
    );
    if (entry.tags[1] === "vxture" || entry.tags[0] === "vxture") {
      assert.ok(
        entry.deviation.trim(),
        `Missing local adaptation explanation: ${entry.name}`,
      );
    }
    assert.ok(
      !entry.covers.includes(entry.name),
      `A preview cannot cover itself: ${entry.name}`,
    );
  }
}

export function checkPreviewProvenance() {
  const path = new URL(
    "../../packages/design-preview/src/preview/registry.tsx",
    import.meta.url,
  );
  const entries = inspectRegistry(readFileSync(path, "utf8"));
  assertProvenance(entries);
  console.log(
    `Preview provenance checked: ${entries.length} entries; explicit source/adaptation; no origin ambiguity.`,
  );
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  if (process.argv.includes("--self-test")) {
    const valid = {
      name: "Example",
      layer: "atom",
      tags: ["shadcn", "adapted"],
      deviation: "",
      covers: [],
    };
    assertProvenance([valid]);
    assert.throws(
      () => assertProvenance([{ ...valid, tags: ["origin", "component"] }]),
      /Ambiguous/,
    );
    assert.throws(
      () => assertProvenance([{ ...valid, tags: ["shadcn", "vxture"] }]),
      /Missing/,
    );
    assert.throws(() => assertProvenance([valid, valid]), /Duplicate/);
    assert.throws(() => assertProvenance([]), /No preview/);
    const parsed = inspectRegistry(
      'const entries=[{name:"Example",layer:"atom",tags:["shadcn","adapted"]}];',
    );
    assert.equal(parsed.length, 1);
    assertProvenance(parsed);
    console.log("Preview provenance negative fixtures passed.");
  } else checkPreviewProvenance();
}
