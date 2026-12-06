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
