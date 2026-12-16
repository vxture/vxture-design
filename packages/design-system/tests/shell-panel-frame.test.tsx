import { render, screen, act, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { it, expect, vi } from "vitest";
import {
  ShellPanelToolbar,
  ShellPanelContext,
  ShellPanelDock,
} from "../src/components/shell/ShellPanelFrame";
it("overflow keeps settings visible and preserves secondary actions as available width changes", async () => {
  let width = 300;
  const listeners = new Set<() => void>(),
    close = vi.fn(),
    user = userEvent.setup();
  vi.stubGlobal(
    "ResizeObserver",
    class {
      constructor(private callback: () => void) {}
      observe() {
        listeners.add(this.callback);
      }
      disconnect() {
        listeners.delete(this.callback);
      }
    },
  );
  const rect = vi
    .spyOn(HTMLElement.prototype, "getBoundingClientRect")
    .mockImplementation(function (this: HTMLElement) {
      const value = this.dataset.slot === "shell-panel-toolbar" ? width : 32;
      return {
        x: 0,
        y: 0,
        left: 0,
        top: 0,
        right: value,
        bottom: 32,
        width: value,
        height: 32,
        toJSON: () => ({}),
      };
    });
  const scroll = vi
    .spyOn(HTMLElement.prototype, "scrollWidth", "get")
    .mockImplementation(function (this: HTMLElement) {
      return this.classList.contains("vx-panel-toolbar-actions")
        ? 160
        : this.classList.contains("vx-panel-toolbar-aside")
          ? 112
          : 32;
    });
  try {
    render(
      <ShellPanelToolbar
        title="Agent"
        lead={<span>Icon</span>}
        overflowLabel="More actions"
        titleAside={<button>Ask each</button>}
        actions={<button onClick={close}>Close</button>}
        style={{ paddingLeft: 8, paddingRight: 8, columnGap: 4 }}
      />,
    );
    await user.click(
      await screen.findByRole("button", { name: "More actions" }),
    );
    expect(screen.getByRole("button", { name: "Ask each" })).toBeVisible();
    await user.click(await screen.findByRole("button", { name: "Close" }));
    expect(close).toHaveBeenCalledOnce();
    width = 500;
    act(() => {
      for (const callback of [...listeners]) callback();
    });
    await waitFor(() =>
      expect(
        screen.queryByRole("button", { name: "More actions" }),
      ).not.toBeInTheDocument(),
    );
    expect(screen.getByRole("button", { name: "Close" })).toBeVisible();
  } finally {
    rect.mockRestore();
    scroll.mockRestore();
    vi.unstubAllGlobals();
  }
});
it("single-row panel primitives preserve action slots, semantics and inactive contents", () => {
  const { rerender } = render(
    <ShellPanelDock open width="sm" aria-label="Panel">
      <ShellPanelToolbar
        title="Assistant"
        lead={<span>Identity</span>}
        titleAside="Review"
        actions={<button>Close</button>}
      />
      <ShellPanelContext actions={<button>Scope</button>}>
        Current record
      </ShellPanelContext>
      <input aria-label="Draft" defaultValue="Keep" />
    </ShellPanelDock>,
  );
  expect(
    screen.getByRole("heading", { name: "Assistant", level: 2 }),
  ).toBeInTheDocument();
  expect(screen.getByRole("button", { name: "Close" })).toBeInTheDocument();
  const input = screen.getByRole("textbox", { name: "Draft" });
  rerender(
    <ShellPanelDock open={false} width="lg" aria-label="Panel">
      <ShellPanelToolbar
        title="Assistant"
        lead={<span>Identity</span>}
        titleAside="Review"
        actions={<button>Close</button>}
      />
      <ShellPanelContext actions={<button>Scope</button>}>
        Current record
      </ShellPanelContext>
      <input aria-label="Draft" defaultValue="Keep" />
    </ShellPanelDock>,
  );
  const panel = screen.getByRole("complementary", { hidden: true });
  expect(panel).toHaveAttribute("aria-hidden", "true");
  expect(panel).toHaveAttribute("inert");
  expect(panel).not.toHaveAttribute("hidden");
  expect(input.isConnected).toBe(true);
  expect(panel.querySelector("input")).toBe(input);
  expect(panel.querySelector("input")).toHaveValue("Keep");
});
