/**
 * `ShellBootScreen` / `ShellLauncher` / `ShellSearchBox`。
 *
 * 三件的共同点是**时序**：启动屏要等一拍才现身（否则快的那次会闪一下转圈）、
 * 启动器与搜索面板都是浮层（开合的来源不止一个）。时序写错不报错——它表现为
 * 「偶尔闪一下」或者「点了没反应」，两种都难复现。
 */

import { act, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { ShellBootScreen } from "../src/components/shell/ShellBootScreen";
import { ShellLauncher } from "../src/components/shell/ShellLauncher";
import { ShellSearchBox } from "../src/components/shell/ShellSearchBox";

const cls = (el: Element | null) => (el as HTMLElement)?.className ?? "";
const hasClass = (el: Element | null, token: string) =>
  cls(el).split(" ").filter(Boolean).includes(token);

/* ── ShellBootScreen ──────────────────────────────────────────────────────── */

describe("ShellBootScreen · 底色立刻铺，转圈等一拍", () => {
  /**
   * **底色必须立刻铺上，与转圈的延迟无关。**
   *
   * 容器无论可见与否都占满视口并涂 `bg-background`——否则在转圈出现之前会露出
   * 浏览器的默认白底，**暗色模式下就是一记白闪**。这正是这一整个件存在的理由，
   * 把它做没了等于白做。
   */
  it("首帧就铺满视口并涂底色，即使转圈还没出来", () => {
    const { container } = render(<ShellBootScreen />);
    const root = container.firstElementChild as HTMLElement;
    expect(hasClass(root, "min-h-screen")).toBe(true);
    expect(hasClass(root, "bg-background")).toBe(true);
    // 还没到点，里面是空的
    expect(container.querySelector("svg")).toBeNull();
  });

  /**
   * 转圈**延迟出现**：加载在 250ms 内完成的那些次，用户根本不该看到转圈——
   * 一个一闪而过的转圈比什么都不显示更像卡顿。
   */
  it("到点之后转圈才出来", async () => {
    vi.useFakeTimers();
    const { container } = render(<ShellBootScreen delayMs={250} />);
    expect(container.querySelector("svg")).toBeNull();

    await act(async () => {
      vi.advanceTimersByTime(250);
    });
    expect(container.querySelector("svg")).not.toBeNull();
    vi.useRealTimers();
  });

  /** `delayMs={0}` 是「立刻显示」，不是「用缺省值」。 */
  it("delayMs=0 时首帧就有转圈", () => {
    const { container } = render(<ShellBootScreen delayMs={0} />);
    expect(container.querySelector("svg")).not.toBeNull();
  });

  /**
   * 卸载要清定时器。
   *
   * ⚠ 断言的是 clearTimeout 真的被调了。第一版写的是「推进时钟不抛」——
   * React 18 起卸载后 setState 已经不再警告，那条断言清不清都通过。
   */
  it("到点前卸载会清掉定时器", () => {
    const clear = vi.spyOn(window, "clearTimeout");
    const { unmount } = render(<ShellBootScreen delayMs={250} />);
    const before = clear.mock.calls.length;
    unmount();
    expect(clear.mock.calls.length).toBeGreaterThan(before);
    clear.mockRestore();
  });

  /**
   * 整块是 `status` + `aria-busy`——读屏器要知道「正在加载」，
   * 而不是把一个空白页面念成「什么都没有」。
   */
  it("对读屏器报「正在忙」", () => {
    render(<ShellBootScreen />);
    const region = screen.getByRole("status");
    expect(region).toHaveAttribute("aria-busy", "true");
    expect(region).toHaveAttribute("aria-live", "polite");
  });

  it("文案给了才渲染", async () => {
    const { container } = render(
      <ShellBootScreen delayMs={0} label="正在加载" description="稍候" />,
    );
    expect(screen.getByText("正在加载")).toBeInTheDocument();
    expect(screen.getByText("稍候")).toBeInTheDocument();

    const bare = render(<ShellBootScreen delayMs={0} />);
    // 只有转圈，没有文字
    expect(bare.container.textContent).toBe("");
    void container;
  });
});

// R06: launcher destinations and modal search supersede the retired inline/radio contracts.
describe("ShellLauncher destination navigation", () => {
  const items = [
    {
      key: "home",
      label: "Home",
      icon: "home" as const,
      href: "/home",
      active: true,
      description: "Current destination",
    },
    { key: "work", label: "Work", icon: "workspace" as const, href: "/work" },
  ];
  it("opens a labelled panel and exposes real destination links", async () => {
    const user = userEvent.setup();
    render(<ShellLauncher items={items} />);
    expect(screen.queryByRole("dialog")).toBeNull();
    await user.click(screen.getByRole("button", { name: "Sections" }));
    expect(
      await screen.findByRole("dialog", { name: "Select a section" }),
    ).toBeVisible();
    expect(screen.getByRole("link", { name: /Home/ })).toHaveAttribute(
      "href",
      "/home",
    );
    expect(screen.getByText("Current destination")).toBeInTheDocument();
  });
  it("reports selection and closes", async () => {
    const user = userEvent.setup(),
      select = vi.fn();
    render(
      <ShellLauncher
        items={[{ key: "work", label: "Work", icon: "workspace" }]}
        onSelect={select}
      />,
    );
    await user.click(screen.getByRole("button", { name: "Sections" }));
    await user.click(await screen.findByRole("button", { name: /Work/ }));
    expect(select).toHaveBeenCalledExactlyOnceWith("work");
    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
  });
  it("preserves host labels and disabled destinations", async () => {
    const user = userEvent.setup();
    render(
      <ShellLauncher
        buttonLabel="Open products"
        panelLabel="Products"
        groups={[
          {
            key: "team",
            label: "Team",
            items: [
              {
                key: "blocked",
                label: "Blocked",
                icon: "settings",
                disabled: true,
              },
            ],
          },
        ]}
      />,
    );
    await user.click(screen.getByRole("button", { name: "Open products" }));
    expect(
      await screen.findByRole("dialog", { name: "Products" }),
    ).toBeVisible();
    expect(
      screen.getByText("Blocked").closest("[aria-disabled]"),
    ).toHaveAttribute("aria-disabled", "true");
  });
});
describe("ShellSearchBox modal retrieval", () => {
  it.each(["", "  ", "initial query"])(
    "query %j alone never opens the modal",
    (query) => {
      render(
        <ShellSearchBox query={query} onQueryChange={vi.fn()} groups={[]} />,
      );
      expect(screen.queryByRole("dialog")).toBeNull();
      expect(
        screen.getByRole("button", { name: "Global search" }),
      ).toHaveAttribute("aria-expanded", "false");
    },
  );
  it("opens suggestions, focuses the query, and selects once", async () => {
    const user = userEvent.setup(),
      select = vi.fn();
    render(
      <ShellSearchBox
        query=""
        onQueryChange={vi.fn()}
        groups={[]}
        initialGroups={[
          {
            key: "recent",
            heading: "Recent",
            items: [{ key: "work", label: "Recent work", onSelect: select }],
          },
        ]}
      />,
    );
    await user.click(screen.getByRole("button", { name: "Global search" }));
    expect(await screen.findByRole("combobox")).toHaveFocus();
    await user.click(screen.getByRole("option", { name: /Recent work/ }));
    expect(select).toHaveBeenCalledOnce();
    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
  });
  it("forwards edits and shows host results with loading state", async () => {
    const user = userEvent.setup(),
      change = vi.fn();
    render(
      <ShellSearchBox
        query="guide"
        onQueryChange={change}
        groups={[
          {
            key: "pages",
            heading: "Pages",
            items: [
              {
                key: "guide",
                label: "Guide",
                description: "Help article",
                onSelect: vi.fn(),
              },
            ],
          },
        ]}
        loading
      />,
    );
    await user.click(screen.getByRole("button", { name: "Global search" }));
    const input = await screen.findByRole("combobox");
    await user.type(input, "x");
    expect(change).toHaveBeenCalledWith("guidex");
    expect(screen.getByRole("status")).toHaveTextContent("Searching");
    expect(screen.getByRole("option", { name: /Guide/ })).toBeInTheDocument();
  });
  it("closes with Escape, clears the controlled query and restores trigger focus", async () => {
    const user = userEvent.setup(),
      change = vi.fn();
    render(
      <ShellSearchBox query="missing" onQueryChange={change} groups={[]} />,
    );
    const trigger = screen.getByRole("button", { name: "Global search" });
    await user.click(trigger);
    expect(await screen.findByText(/No matching results/)).toBeVisible();
    await user.keyboard("{Escape}");
    await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
    expect(change).toHaveBeenCalledWith("");
    await waitFor(() => expect(trigger).toHaveFocus());
  });
  it.each(["k", "K"])("Ctrl+%s opens and focuses modal search", async (key) => {
    const user = userEvent.setup();
    render(<ShellSearchBox query="" onQueryChange={vi.fn()} groups={[]} />);
    await user.keyboard("{Control>}" + key + "{/Control}");
    expect(await screen.findByRole("combobox")).toHaveFocus();
  });
  it("respects shortcutKey=null", async () => {
    const user = userEvent.setup();
    render(
      <ShellSearchBox
        query=""
        onQueryChange={vi.fn()}
        groups={[]}
        shortcutKey={null}
      />,
    );
    await user.keyboard("{Control>}k{/Control}");
    expect(screen.queryByRole("dialog")).toBeNull();
  });
});
