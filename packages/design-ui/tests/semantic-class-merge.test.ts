import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { cn } from "../src/utils/cn";

const theme = readFileSync(
  resolve(process.cwd(), "../design-tokens/src/styles/theme.css"),
  "utf8",
);
const roles = [
  ...theme.matchAll(/--text-([a-z0-9-]+): var\(--[a-z0-9-]+-font-size\)/g),
].map((match) => match[1]);

describe("generated typography roles survive color composition", () => {
  it.each(roles)(
    "%s remains a font size alongside a foreground color",
    (role) => {
      expect(cn(`text-${role}`, "text-foreground")).toBe(
        `text-${role} text-foreground`,
      );
      expect(cn(`text-${role}`, "text-sm")).toBe("text-sm");
    },
  );
  it("annotation overrides keep a single effective height and size", () => {
    expect(cn("h-badge-sm", "h-badge-md")).toBe("h-badge-md");
    expect(cn("size-badge-lg", "size-icon-lg")).toBe("size-icon-lg");
  });
});
