import { act, render, screen } from "@testing-library/react";
import { beforeEach, expect, it, vi } from "vitest";
import {
  ContentWidthProvider,
  ContentWidthContainer,
  useContentWidth,
} from "../src/theme/contentWidth";
import { ShellPreferencePanel } from "../src/components/shell/ShellChrome";
function Probe() {
  const width = useContentWidth();
  return (
    <>
      <button onClick={() => width.setValue("wide")}>Wide choice</button>
      <ContentWidthContainer>
        <span>{width.value}</span>
      </ContentWidthContainer>
    </>
  );
}
beforeEach(() => localStorage.clear());
it("fixed page headings share the content width while the body alone owns vertical safety insets", () => {
  const view = render(
    <ContentWidthProvider value="narrow">
      <ContentWidthContainer gutter="page" blockInset="none">
        <h1>Toolbar</h1>
      </ContentWidthContainer>
      <ContentWidthContainer gutter="page">
        <p>Canvas</p>
      </ContentWidthContainer>
    </ContentWidthProvider>,
  );
  const regions = view.container.querySelectorAll("[data-content-gutter]");
  expect(regions[0]).toHaveAttribute("data-inset", "none");
  expect(regions[0]).not.toHaveAttribute("data-safe-bottom");
  expect(regions[1]).toHaveAttribute("data-safe-bottom", "true");
  const widths = view.container.querySelectorAll("[data-content-width]");
  expect(widths[0]).toHaveStyle({ maxWidth: "1280px" });
  expect(widths[1]).toHaveStyle({ maxWidth: "1280px" });
  expect(regions[1]).toHaveStyle({
    maxWidth: "calc(1280px + 2 * var(--vx-content-page-gutter))",
  });
  expect((regions[0] as HTMLElement).style.paddingInline).toBe(
    (regions[1] as HTMLElement).style.paddingInline,
  );
});
it("preserves the pre-hydration width through CSS and then hands sizing back to controlled preferences", () => {
  document.documentElement.style.setProperty(
    "--vx-content-width-boot",
    "1920px",
  );
  const tree = (bootstrap: boolean) => (
    <ContentWidthProvider value="default" bootstrap={bootstrap}>
      <ContentWidthContainer gutter="page">
        <p>Page</p>
      </ContentWidthContainer>
    </ContentWidthProvider>
  );
  const view = render(tree(true));
  expect(view.container.querySelector("[data-content-width]")).toHaveStyle({
    maxWidth: "var(--vx-content-width-boot, 1440px)",
  });
  expect(view.container.querySelector("[data-content-gutter]")).toHaveStyle({
    maxWidth:
      "calc(var(--vx-content-width-boot, 1440px) + 2 * var(--vx-content-page-gutter))",
  });
  view.rerender(tree(false));
  expect(view.container.querySelector("[data-content-width]")).toHaveStyle({
    maxWidth: "1440px",
  });
});
it("session-local providers stay independent and do not read storage", () => {
  const get = vi.spyOn(Storage.prototype, "getItem"),
    set = vi.spyOn(Storage.prototype, "setItem");
  render(
    <>
      <ContentWidthProvider defaultValue="narrow">
        <Probe />
      </ContentWidthProvider>
      <ContentWidthProvider>
        <Probe />
      </ContentWidthProvider>
    </>,
  );
  act(() => screen.getAllByText("Wide choice")[0]!.click());
  expect(screen.getByText("wide")).toBeInTheDocument();
  expect(screen.getByText("default")).toBeInTheDocument();
  expect(get).not.toHaveBeenCalled();
  expect(set).not.toHaveBeenCalled();
});
it("controlled product value and limits outrank saved state", () => {
  const change = vi.fn();
  localStorage.setItem("custom", "wide");
  const view = render(
    <ContentWidthProvider
      value="narrow"
      limits={{ narrow: 1100 }}
      onValueChange={change}
    >
      <Probe />
    </ContentWidthProvider>,
  );
  expect(view.container.querySelector("[data-content-width]")).toHaveStyle({
    maxWidth: "1100px",
  });
  act(() => screen.getByText("Wide choice").click());
  expect(change).toHaveBeenCalledWith("wide");
  expect(screen.getByText("narrow")).toBeInTheDocument();
  expect(localStorage.getItem("custom")).toBe("wide");
});
it("page gutters stay outside the usable width and follow preference changes", () => {
  const view = render(
    <ContentWidthProvider>
      <ContentWidthContainer gutter="page" className="page-content">
        <Probe />
      </ContentWidthContainer>
    </ContentWidthProvider>,
  );
  const content = view.container.querySelector(".page-content")!;
  const gutter = content.parentElement!;
  expect(gutter).toHaveAttribute("data-slot", "shell-content-region");
  expect(gutter).toHaveAttribute("data-content-gutter", "page");
  expect(gutter).toHaveClass("p-lg", "max-sm:p-md");
  expect(gutter).toHaveAttribute("data-safe-bottom", "true");
  expect(gutter).toHaveClass("vx-content-page");
  expect(gutter).toHaveStyle({
    maxWidth: "calc(1440px + 2 * var(--vx-content-page-gutter))",
    paddingInline: "var(--vx-content-page-gutter)",
    marginInline: "auto",
  });
  expect(gutter).toHaveStyle({
    paddingBottom: "max(var(--spacing-6xl), env(safe-area-inset-bottom, 0px))",
  });
  expect(content).toHaveStyle({ maxWidth: "1440px", width: "100%" });
  expect(content).not.toHaveClass("px-lg");
  act(() => screen.getByText("Wide choice").click());
  expect(content).toHaveStyle({ maxWidth: "1920px" });
  expect(gutter).toHaveStyle({
    maxWidth: "calc(1920px + 2 * var(--vx-content-page-gutter))",
  });
  expect(
    view.container.querySelectorAll("[data-content-gutter=page]"),
  ).toHaveLength(1);
});
it("continues in memory when persistence is blocked", () => {
  const set = vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
    throw Error("blocked");
  });
  render(
    <ContentWidthProvider>
      <Probe />
    </ContentWidthProvider>,
  );
  act(() => screen.getByText("Wide choice").click());
  expect(screen.getByText("wide")).toBeInTheDocument();
  set.mockRestore();
});
it("preference panel enables the provider-owned optional width row", () => {
  render(
    <ContentWidthProvider>
      <ShellPreferencePanel
        locale="en"
        theme="system"
        onLocaleChange={() => {}}
        onThemeChange={() => {}}
        showContentWidth
        labels={{ contentWidth: "Content width" }}
      />
    </ContentWidthProvider>,
  );
  expect(
    screen.getByRole("radiogroup", { name: "Content width" }),
  ).toBeInTheDocument();
});
