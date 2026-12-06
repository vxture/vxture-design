import { act, renderHook } from "@testing-library/react";
import { it, expect, vi } from "vitest";
import { ThemeProvider, useTheme } from "../src/theme/ThemeProvider";
it("session visuals change without storage, cookies or app readiness", () => {
  const get = vi.spyOn(Storage.prototype, "getItem"),
    set = vi.spyOn(Storage.prototype, "setItem"),
    cookie = vi.spyOn(document, "cookie", "set");
  const view = renderHook(() => useTheme(), {
    wrapper: ({ children }) => (
      <ThemeProvider defaultMode="light">{children}</ThemeProvider>
    ),
  });
  act(() => {
    view.result.current.setFontSize("large");
    view.result.current.setDensity("comfortable");
    view.result.current.setMode("dark");
  });
  expect(document.documentElement).toHaveClass(
    "dark",
    "vx-font-large",
    "density-comfortable",
  );
  expect(get).not.toHaveBeenCalled();
  expect(set).not.toHaveBeenCalled();
  expect(cookie).not.toHaveBeenCalled();
  expect(document.documentElement).not.toHaveAttribute("data-app-ready");
  view.unmount();
  expect(document.documentElement).not.toHaveClass(
    "dark",
    "vx-font-large",
    "density-comfortable",
  );
});
