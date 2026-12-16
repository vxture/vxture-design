import { render, screen, fireEvent } from "@testing-library/react";
import { useState } from "react";
import { expect, it } from "vitest";
import { ShellContentRegion } from "../src/components/layout/ShellLayout";
import { WorkbenchLayout } from "../src/components/layout/WorkbenchLayout";

it("composes fixed canvas heading and scrollable body with the same host container without losing drafts", () => {
  const wrap = (children: React.ReactNode, region: "header" | "body") => (
    <div data-page-region={region}>{children}</div>
  );
  const props = {
    variant: "canvas" as const,
    mainLabel: "Canvas",
    inspectorLabel: "Panel",
    mainHeader: <h1>Canvas title</h1>,
    main: <input aria-label="Region draft" defaultValue="Keep me" />,
    inspector: <p>Panel body</p>,
    renderMainRegion: wrap,
  };
  const { container, rerender } = render(<WorkbenchLayout {...props} />);
  const draft = screen.getByRole("textbox", { name: "Region draft" });
  expect(
    screen
      .getByRole("heading", { name: "Canvas title" })
      .closest("[data-page-region]"),
  ).toHaveAttribute("data-page-region", "header");
  expect(draft.closest("[data-page-region]")).toHaveAttribute(
    "data-page-region",
    "body",
  );
  expect(draft.closest("[data-slot=shell-content-region]")).toBeNull();
  rerender(<WorkbenchLayout {...props} panelWidth="wide" />);
  expect(screen.getByRole("textbox", { name: "Region draft" })).toBe(draft);
  expect(draft).toHaveValue("Keep me");
  expect(container.querySelectorAll("[data-page-region]")).toHaveLength(2);
});

it("canvas workbench owns full-height columns and keeps both drafts while changing compact views", () => {
  const { container, rerender } = render(
    <WorkbenchLayout
      variant="canvas"
      mainLabel="Workspace"
      inspectorLabel="Conversation"
      switchLabel="Workspace view"
      main={<input aria-label="Canvas draft" defaultValue="Keep canvas" />}
      inspector={
        <input aria-label="Conversation draft" defaultValue="Keep message" />
      }
    />,
  );
  const canvas = screen.getByRole("textbox", { name: "Canvas draft" }),
    message = screen.getByRole("textbox", { name: "Conversation draft" });
  fireEvent.click(screen.getByRole("radio", { name: "Workspace" }));
  expect(screen.getByRole("textbox", { name: "Canvas draft" })).toBe(canvas);
  expect(screen.getByRole("textbox", { name: "Conversation draft" })).toBe(
    message,
  );
  rerender(
    <WorkbenchLayout
      variant="canvas"
      panelWidth="wide"
      mainLabel="Workspace"
      inspectorLabel="Conversation"
      main={<input aria-label="Canvas draft" defaultValue="Keep canvas" />}
      inspector={
        <input aria-label="Conversation draft" defaultValue="Keep message" />
      }
    />,
  );
  expect(
    container.querySelector("[data-slot=canvas-workbench-panel]"),
  ).toHaveAttribute("data-width", "wide");
  expect(canvas).toHaveValue("Keep canvas");
  expect(message).toHaveValue("Keep message");
});

it("owns all four content insets and keeps navigation on its existing rail scale", () => {
  const { container } = render(
    <>
      <ShellContentRegion>Content</ShellContentRegion>
      <ShellContentRegion inset="navigation">Navigation</ShellContentRegion>
    </>,
  );
  const regions = container.querySelectorAll(
    "[data-slot=shell-content-region]",
  );
  expect(regions[0]).toHaveClass("p-lg", "max-sm:p-md");
  expect(regions[1]).toHaveClass(
    "px-sidebar-inner",
    "pt-sidebar-inner",
    "pb-sidebar-safe",
  );
  expect(regions[1]).not.toHaveClass("p-lg");
});

function Draft() {
  const [value, setValue] = useState("");
  return (
    <input
      aria-label="Draft"
      value={value}
      onChange={(e) => setValue(e.target.value)}
    />
  );
}

it("insets each standalone column once and removes the embedded main inset without remounting", () => {
  const dock = document.createElement("div");
  document.body.append(dock);
  const props = {
    main: <Draft />,
    inspector: <p>Progress body</p>,
    mainLabel: "Main",
    inspectorLabel: "Progress",
  };
  const { rerender, unmount } = render(<WorkbenchLayout {...props} />);
  const draft = screen.getByRole("textbox", { name: "Draft" });
  fireEvent.change(draft, { target: { value: "Preserved" } });
  expect(draft.closest("[data-slot=shell-content-region]")).toHaveAttribute(
    "data-inset",
    "content",
  );
  expect(
    screen
      .getByText("Progress body")
      .closest("[data-slot=shell-content-region]"),
  ).toHaveClass("p-lg");
  rerender(<WorkbenchLayout {...props} inspectorTarget={dock} />);
  expect(screen.getByRole("textbox", { name: "Draft" })).toBe(draft);
  expect(draft).toHaveValue("Preserved");
  expect(draft.closest("[data-slot=shell-content-region]")).toHaveAttribute(
    "data-inset",
    "none",
  );
  expect(
    screen
      .getByText("Progress body")
      .closest("[data-slot=shell-content-region]"),
  ).toHaveClass("p-lg");
  unmount();
  dock.remove();
});
