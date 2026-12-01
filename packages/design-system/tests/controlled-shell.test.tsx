/**
 * AF03 controlled shell seams and legacy isolation regressions.
 * @package @vxture/design-system
 * @layer Presentation
 * @category Tests
 * @author AI-Generated
 * @date 2026-12-01
 */
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import {
  ControlledThemeProvider,
  useTheme,
  type ThemeContextValue,
} from "../src/theme/ThemeProvider";
import {
  ContentWidthProvider,
  useContentWidth,
} from "../src/theme/contentWidth";
import { ShellSidebarNav } from "../src/components/shell/ShellSidebarNav";
import {
  ShellSearchField,
  ShellScrollFeedback,
} from "../src/components/shell/ShellControlled";
import {
  ShellBrand,
  ShellIconGroup,
  ShellDock,
  ShellLegalFooter,
} from "../src/components/shell/ShellChrome";

const value: ThemeContextValue = {
  theme: "dark",
  mode: "dark",
  density: "comfortable",
  fontSize: "large",
  setMode: vi.fn(),
  toggle: vi.fn(),
  setTheme: vi.fn(),
  setDensity: vi.fn(),
  setFontSize: vi.fn(),
};
function Probe() {
  const theme = useTheme();
  return (
    <button onClick={() => theme.setDensity("compact")}>{theme.density}</button>
  );
}
const navProps = {
  sections: [
    {
      id: "stable-id",
      title: "Group",
      items: [{ href: "/a", label: "Page", icon: "home" as const }],
    },
  ],
  collapsed: false,
  onToggleCollapsed: vi.fn(),
  isActive: () => false,
  storageKeyPrefix: "a",
};

describe("host-controlled shell", () => {
  it("controlled visual modes do not touch storage, cookies, or application readiness", () => {
    const get = vi.spyOn(Storage.prototype, "getItem"),
      set = vi.spyOn(Storage.prototype, "setItem");
    const cookie = document.cookie;
    const view = render(
      <ControlledThemeProvider value={value}>
        <Probe />
      </ControlledThemeProvider>,
    );
    expect(document.documentElement).toHaveClass(
      "dark",
      "density-comfortable",
      "vx-font-large",
    );
    expect(document.documentElement.hasAttribute("data-app-ready")).toBe(false);
    expect(get).not.toHaveBeenCalled();
    expect(set).not.toHaveBeenCalled();
    expect(document.cookie).toBe(cookie);
    fireEvent.click(screen.getByText("comfortable"));
    expect(value.setDensity).toHaveBeenCalledWith("compact");
    expect(screen.getByText("comfortable")).toBeVisible();
    document.documentElement.classList.add("product-owned");
    view.unmount();
    expect(document.documentElement).toHaveClass("product-owned");
    expect(document.documentElement).not.toHaveClass("dark");
  });
  it("updates visual values and restores root modes on unmount", () => {
    document.documentElement.className = "density-default vx-font-default";
    const view = render(
      <ControlledThemeProvider value={value}>
        <Probe />
      </ControlledThemeProvider>,
    );
    view.rerender(
      <ControlledThemeProvider
        value={{
          ...value,
          theme: "light",
          density: "compact",
          fontSize: "small",
        }}
      >
        <Probe />
      </ControlledThemeProvider>,
    );
    expect(document.documentElement).toHaveClass(
      "density-compact",
      "vx-font-small",
    );
    expect(document.documentElement).not.toHaveClass("dark");
    view.unmount();
    expect(document.documentElement).toHaveClass(
      "density-default",
      "vx-font-default",
    );
  });
  it("controlled content width never reads/writes storage or subscribes to global preference events", () => {
    const get = vi.spyOn(Storage.prototype, "getItem"),
      set = vi.spyOn(Storage.prototype, "setItem"),
      listen = vi.spyOn(window, "addEventListener"),
      changed = vi.fn();
    function Width() {
      const w = useContentWidth();
      return <button onClick={() => w.setValue("wide")}>{w.value}</button>;
    }
    render(
      <ContentWidthProvider value="narrow" onValueChange={changed}>
        <Width />
      </ContentWidthProvider>,
    );
    fireEvent.click(screen.getByText("narrow"));
    expect(changed).toHaveBeenCalledWith("wide");
    expect(get).not.toHaveBeenCalled();
    expect(set).not.toHaveBeenCalled();
    expect(
      listen.mock.calls.some(
        (args) => args[0] === "storage" || args[0] === "vx:content-width",
      ),
    ).toBe(false);
  });
  it("sidebar switches storage namespaces on the same instance and preserves SSR initial expansion", async () => {
    localStorage.setItem("a-groups-closed", JSON.stringify(["stable-id"]));
    const view = render(<ShellSidebarNav {...navProps} />);
    await waitFor(() =>
      expect(screen.getByRole("button", { name: "Group" })).toHaveAttribute(
        "aria-expanded",
        "false",
      ),
    );
    view.rerender(<ShellSidebarNav {...navProps} storageKeyPrefix="b" />);
    await waitFor(() => expect(screen.getByText("Page")).toBeVisible());
  });
  it("sidebar controlled IDs survive title changes and do not touch storage", () => {
    const get = vi.spyOn(Storage.prototype, "getItem"),
      set = vi.spyOn(Storage.prototype, "setItem"),
      change = vi.fn();
    const view = render(
      <ShellSidebarNav
        {...navProps}
        closedGroupIds={["stable-id"]}
        onClosedGroupIdsChange={change}
      />,
    );
    expect(screen.getByRole("button", { name: "Group" })).toHaveAttribute(
      "aria-expanded",
      "false",
    );
    view.rerender(
      <ShellSidebarNav
        {...navProps}
        sections={[{ ...navProps.sections[0]!, title: "Translated" }]}
        closedGroupIds={["stable-id"]}
        onClosedGroupIdsChange={change}
      />,
    );
    expect(screen.getByRole("button", { name: "Translated" })).toHaveAttribute(
      "aria-expanded",
      "false",
    );
    fireEvent.click(screen.getByText("Translated"));
    expect(change).toHaveBeenCalledWith([]);
    expect(get).not.toHaveBeenCalled();
    expect(set).not.toHaveBeenCalled();
  });
  it("search owns Escape/IME behavior without host-specific transport", () => {
    const submit = vi.fn(),
      close = vi.fn();
    render(
      <ShellSearchField
        label="Find"
        closeLabel="Close"
        value="test"
        onChange={vi.fn()}
        onClose={close}
        onSubmit={submit}
      />,
    );
    const input = screen.getByRole("textbox", { name: "Find" });
    fireEvent.keyDown(input, { key: "Enter", isComposing: true });
    expect(submit).not.toHaveBeenCalled();
    fireEvent.keyDown(input, { key: "Enter" });
    expect(submit).toHaveBeenCalledOnce();
    fireEvent.keyDown(input, { key: "Escape" });
    expect(close).toHaveBeenCalledOnce();
  });
  it("scroll feedback shows actual line elements, obeys host visibility and exposes only the scroll action", () => {
    const action = vi.fn(),
      view = render(
        <ShellScrollFeedback
          visible={false}
          atEnd={false}
          endLabel="End"
          scrollLabel="Down"
          onScroll={action}
        />,
      );
    expect(screen.queryByLabelText("Down")).not.toBeInTheDocument();
    view.rerender(
      <ShellScrollFeedback
        visible
        atEnd={false}
        endLabel="End"
        scrollLabel="Down"
        onScroll={action}
      />,
    );
    fireEvent.click(screen.getByLabelText("Down"));
    expect(action).toHaveBeenCalledOnce();
    view.rerender(
      <ShellScrollFeedback
        visible
        atEnd
        endLabel="End"
        scrollLabel="Down"
        onScroll={action}
      />,
    );
    expect(
      screen.getByText("End").querySelectorAll('span[aria-hidden="true"]'),
    ).toHaveLength(2);
  });
  it("brand/action spacing use public props and controlled dock is not a CSS overlay", () => {
    const view = render(
      <>
        <ShellBrand label="Brand" truncate />
        <ShellIconGroup label="Actions" spacing="actions">
          <button>Action</button>
        </ShellIconGroup>
        <ShellDock presentation="surface" width="fill">
          Panel
        </ShellDock>
        <ShellLegalFooter copyright="Host" links={[]} />
      </>,
    );
    expect(screen.getByText("Brand")).toHaveClass("truncate");
    expect(screen.getByRole("group")).toHaveClass("gap-1");
    expect(view.container.querySelector("aside")).not.toHaveClass("fixed");
    expect(screen.queryByText("Terms of Service")).not.toBeInTheDocument();
  });
});
