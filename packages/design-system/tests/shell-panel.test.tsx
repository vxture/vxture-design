/**
 * `ShellPanel` —— 外壳弹层面板的**结构语法**（零业务语义）。
 *
 * 这一族只收语法不收内容：它不认识「租户」「配额」「账单」，业务词汇全部由
 * props 传入。它保证的是**各产品的面板逐像素一致**——而「一致」这件事写错了
 * 不报错，只表现为「这个面板的图标比隔壁那个往左半格」。
 *
 * 96 条分支，此前 0%。
 */

import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { Icon, Popover, PopoverTrigger } from "@vxture/design-ui";
import {
  SHELL_PANEL_HAIRLINE,
  ShellPanelContent,
  ShellPanelControlRow,
  ShellPanelHeader,
  ShellResourcePanel,
  ShellResourceMenu,
  ShellPanelMeterRow,
  ShellScopePanel,
  ShellPanelRow,
  ShellPanelSection,
  ShellPanelSectionTitle,
  ShellPanelSlots,
  ShellPanelSurface,
  ShellScopeButton,
} from "../src/components/shell/ShellPanel";

const cls = (el: Element | null) => (el as HTMLElement)?.className ?? "";
const hasClass = (el: Element | null, token: string) =>
  cls(el).split(" ").filter(Boolean).includes(token);

/* ── ShellPanelContent ────────────────────────────────────────────────────── */

describe("ShellPanelContent · 打开时不抢焦点", () => {
  /**
   * **`initialFocus` 必须拦掉。**
   *
   * Radix 默认把焦点移进浮层的第一个可聚焦元素。对**菜单**是对的（用户就是来
   * 选一项的），但这类面板是「看一眼当前状态、顺手点个入口」——一打开就有个
   * 下拉被套上焦点环，读起来像是它已经被选中、正等着输入。
   *
   * 触发器保持焦点，Tab 仍可正常进入面板，键盘可达性不受影响。
   */
  it("打开后焦点留在触发器上，不跳进面板", async () => {
    const user = userEvent.setup();
    render(
      <Popover>
        <PopoverTrigger>打开</PopoverTrigger>
        <ShellPanelContent>
          <button>面板里的按钮</button>
        </ShellPanelContent>
      </Popover>,
    );
    const trigger = screen.getByRole("button", { name: "打开" });
    await user.click(trigger);
    await screen.findByRole("button", { name: "面板里的按钮" });

    expect(document.activeElement).toBe(trigger);
  });

  /** 调用方自己的 `initialFocus` 仍然收得到——拦掉的是默认行为，不是回调。 */
  it("调用方的 initialFocus 照样被调用", async () => {
    const user = userEvent.setup();
    const initialFocus = vi.fn(() => false);
    render(
      <Popover>
        <PopoverTrigger>打开</PopoverTrigger>
        <ShellPanelContent initialFocus={initialFocus}>
          <button>x</button>
        </ShellPanelContent>
      </Popover>,
    );
    await user.click(screen.getByRole("button", { name: "打开" }));
    await screen.findByRole("button", { name: "x" });
    expect(initialFocus).toHaveBeenCalled();
  });

  it("面板宽度与内距是件自己定的，不由调用点各写一串", async () => {
    const user = userEvent.setup();
    render(
      <Popover>
        <PopoverTrigger>打开</PopoverTrigger>
        <ShellPanelContent>
          <button>x</button>
        </ShellPanelContent>
      </Popover>,
    );
    await user.click(screen.getByRole("button", { name: "打开" }));
    const panel = await screen.findByRole("dialog");
    for (const token of ["w-80", "flex-col", "gap-md", "p-md"]) {
      expect(hasClass(panel, token)).toBe(true);
    }
  });
});

/* ── ShellPanelSection ────────────────────────────────────────────────────── */

describe("ShellPanelSection · 第一段不画上缘线", () => {
  /**
   * `divided` 缺省为 true。**面板第一段要显式传 false**——否则弹层顶部会多出
   * 一条贴着边框的分隔线，看起来像内容被截断了。
   */
  it("缺省画上缘分隔线", () => {
    const { container } = render(
      <ShellPanelSection>
        <div>内容</div>
      </ShellPanelSection>,
    );
    expect(cls(container.firstElementChild)).toContain("border-dashed");
    expect(hasClass(container.firstElementChild, "pt-md")).toBe(true);
  });

  it("divided=false 时不画", () => {
    const { container } = render(
      <ShellPanelSection divided={false}>
        <div>内容</div>
      </ShellPanelSection>,
    );
    expect(cls(container.firstElementChild)).not.toContain("border-dashed");
    expect(hasClass(container.firstElementChild, "pt-md")).toBe(false);
  });

  it("title 给了才出小标题行", () => {
    const a = render(
      <ShellPanelSection title="账户">
        <div>内容</div>
      </ShellPanelSection>,
    );
    expect(screen.getByText("账户")).toBeInTheDocument();
    a.unmount();

    const { container } = render(
      <ShellPanelSection>
        <div>内容</div>
      </ShellPanelSection>,
    );
    expect(container.firstElementChild?.children).toHaveLength(1);
  });

  /** 分隔线常量是**共用的**——`ShellUserMenu` 与这里同款，改一处等于改两处。 */
  it("分隔线走同一个常量", () => {
    const { container } = render(
      <ShellPanelSection>
        <div>x</div>
      </ShellPanelSection>,
    );
    for (const token of SHELL_PANEL_HAIRLINE.split(" ")) {
      expect(hasClass(container.firstElementChild, token)).toBe(true);
    }
  });

  it("小标题与行的左内距同档，图标左缘对齐", () => {
    render(<ShellPanelSectionTitle>标题</ShellPanelSectionTitle>);
    expect(hasClass(screen.getByText("标题"), "px-sm")).toBe(true);
  });
});

/* ── ShellPanelHeader ─────────────────────────────────────────────────────── */

describe("ShellPanelHeader · 标识块三选一", () => {
  it("三样都不给时不渲染标识块", () => {
    const { container } = render(<ShellPanelHeader title="某某租户" />);
    // 只剩右边那一列
    expect(container.firstElementChild?.children).toHaveLength(2);
    expect(
      container.querySelector("[data-slot=avatar-default]"),
    ).toBeInTheDocument();
  });

  it.each([
    ["icon", { icon: "settings" as const }],
    ["avatarSrc", { avatarSrc: "/a.png" }],
    ["avatarFallback", { avatarFallback: <span>VX</span> }],
  ])("给了 %s 就渲染标识块", (_name, props) => {
    const { container } = render(<ShellPanelHeader title="标题" {...props} />);
    expect(container.firstElementChild?.children).toHaveLength(2);
  });

  it("标题右侧的贴标由调用方给，DS 不判断什么算已认证", () => {
    render(
      <ShellPanelHeader title="某某租户" titleAside={<span>已认证</span>} />,
    );
    expect(screen.getByText("已认证")).toBeInTheDocument();
  });

  it("metaRows 逐行渲染，图标可选", () => {
    const { container } = render(
      <ShellPanelHeader
        title="标题"
        metaRows={[
          { key: "a", icon: "settings", content: "带图标的一行" },
          { key: "b", content: "不带图标的一行" },
        ]}
      />,
    );
    expect(screen.getByText("带图标的一行")).toBeInTheDocument();
    expect(screen.getByText("不带图标的一行")).toBeInTheDocument();
    // 只有一行带图标
    expect(container.querySelectorAll("svg")).toHaveLength(2);
  });

  it("不给 metaRows 时只有标题一行", () => {
    const { container } = render(<ShellPanelHeader title="标题" />);
    const right = container.firstElementChild?.firstElementChild as HTMLElement;
    expect(right.children).toHaveLength(1);
  });

  /**
   * 标识块与右侧文字**垂直居中**。`items-start` 会让头像顶着第一行、
   * 下方留一截空白，看起来像掉了一行内容。
   */
  it("标识块与文字垂直居中", () => {
    const { container } = render(
      <ShellPanelHeader title="标题" icon="settings" />,
    );
    expect(hasClass(container.firstElementChild, "items-center")).toBe(true);
  });
});

/* ── ShellPanelRow ────────────────────────────────────────────────────────── */

describe("ShellPanelRow · 三种形态由 props 组合决定", () => {
  /**
   * **只读信息行渲染成 `div`，不进 tab 序。**
   *
   * 渲染成按钮的话，键盘用户 Tab 会停在一堆点了没反应的行上——面板里通常有
   * 七八行，其中大半是只读的。
   */
  it("只有 label / value 时是只读行，不是按钮", () => {
    const { container } = render(<ShellPanelRow label="套餐" value="专业版" />);
    expect(screen.queryByRole("button")).not.toBeInTheDocument();
    expect(screen.queryByRole("link")).not.toBeInTheDocument();
    expect(container.firstElementChild?.tagName).toBe("DIV");
  });

  it("给了 onClick 就是按钮，点得动", async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    render(<ShellPanelRow label="设置" onClick={onClick} />);
    await user.click(screen.getByRole("button", { name: /设置/ }));
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it("给了 href 就是链接", () => {
    render(<ShellPanelRow label="文档" href="/docs" />);
    expect(screen.getByRole("link", { name: /文档/ })).toHaveAttribute(
      "href",
      "/docs",
    );
  });

  /**
   * **`disabled` 保留结构与文案，去掉交互**——「功能在这里，但现在不可用」。
   * 整行删掉的话用户不知道这里本来有东西。
   */
  it("disabled 时保留文案但不再是按钮", () => {
    const { container } = render(
      <ShellPanelRow label="导出" onClick={() => {}} disabled />,
    );
    expect(screen.getByText("导出")).toBeInTheDocument();
    expect(screen.queryByRole("button")).not.toBeInTheDocument();
    expect(hasClass(container.firstElementChild, "opacity-disabled")).toBe(
      true,
    );
  });

  /** 可点的行默认带「可进入」角标；只读行没有。 */
  it("可点的行默认带角标，只读行没有", () => {
    const a = render(<ShellPanelRow label="设置" onClick={() => {}} />);
    expect(a.container.querySelectorAll("svg").length).toBeGreaterThan(0);
    a.unmount();

    const { container } = render(<ShellPanelRow label="套餐" value="专业版" />);
    expect(container.querySelectorAll("svg")).toHaveLength(0);
  });

  it("chevron 可两头覆盖缺省", () => {
    const a = render(
      <ShellPanelRow label="设置" onClick={() => {}} chevron={false} />,
    );
    expect(a.container.querySelectorAll("svg")).toHaveLength(0);
    a.unmount();

    const { container } = render(<ShellPanelRow label="套餐" chevron />);
    expect(container.querySelectorAll("svg").length).toBeGreaterThan(0);
  });

  /** `trailingIcon` 替代 chevron——给「新开页面」这类别的去向语义用。 */
  it("trailingIcon 顶掉 chevron", () => {
    const a = render(<ShellPanelRow label="设置" onClick={() => {}} />);
    const chevronSvg = (a.container.querySelector("svg") as SVGElement)
      .innerHTML;
    a.unmount();

    const { container } = render(
      <ShellPanelRow
        label="外链"
        onClick={() => {}}
        trailingIcon="external-link"
      />,
    );
    expect((container.querySelector("svg") as SVGElement).innerHTML).not.toBe(
      chevronSvg,
    );
  });

  /** 新标签页要**自动补 `rel`**——不补的话被打开的页面能拿到 `window.opener`。 */
  it("newTab 使用外链图标并自动补 rel", () => {
    render(
      <>
        <ShellPanelRow label="文档" href="/docs" newTab />
        <ShellPanelRow label="同页" href="/docs" />
        <ShellPanelRow
          label="指定图标"
          href="/docs"
          trailingIcon="external-link"
        />
      </>,
    );
    const link = screen.getByRole("link", { name: "文档" });
    expect(link).toHaveAttribute("target", "_blank");
    expect(link).toHaveAttribute("rel", "noreferrer noopener");
    const glyph = link.querySelector("svg")?.innerHTML;
    expect(glyph).toBeTruthy();
    expect(glyph).toBe(
      screen.getByRole("link", { name: "指定图标" }).querySelector("svg")
        ?.innerHTML,
    );
    expect(glyph).not.toBe(
      screen.getByRole("link", { name: "同页" }).querySelector("svg")
        ?.innerHTML,
    );
  });

  it("不给 newTab 时不加 target / rel", () => {
    render(<ShellPanelRow label="文档" href="/docs" />);
    const link = screen.getByRole("link");
    expect(link).not.toHaveAttribute("target");
    expect(link).not.toHaveAttribute("rel");
  });

  /** `newTab` 只对 href 生效——onClick 行没有可以新开的目标。 */
  it("只有 onClick 时 newTab 不起作用", () => {
    render(<ShellPanelRow label="设置" onClick={() => {}} newTab />);
    expect(screen.getByRole("button")).not.toHaveAttribute("target");
  });

  /** 链接组件可换成 Next 的 Link 之类。 */
  it("linkComponent 可替换", () => {
    const CustomLink = ({
      href,
      children,
      ...rest
    }: {
      href: string;
      children: React.ReactNode;
    }) => (
      <a href={href} data-custom="1" {...rest}>
        {children}
      </a>
    );
    render(
      <ShellPanelRow label="文档" href="/docs" linkComponent={CustomLink} />,
    );
    expect(screen.getByRole("link")).toHaveAttribute("data-custom", "1");
  });

  /**
   * **危险动作用语义色，不做实心红**——危险项常与常规项挨着，实心底会让整个
   * 面板看起来在报警。同 `ActionMenu` 的 danger 判断。
   */
  it("danger 用文字色而不是实心底", () => {
    const { container } = render(
      <ShellPanelRow label="退出登录" onClick={() => {}} danger />,
    );
    const btn = container.querySelector("button") as HTMLElement;
    expect(hasClass(btn, "text-destructive-text")).toBe(true);
    // 不是实心：常态没有 destructive 底色，只有 hover 才有
    expect(hasClass(btn, "bg-destructive")).toBe(false);
  });

  it("active 用 secondary 底标注，与 hover 区分", () => {
    const { container } = render(<ShellPanelRow label="当前项" active />);
    expect(hasClass(container.firstElementChild, "bg-secondary")).toBe(true);
  });

  it("description 给了才出副行，并让行高改成自适应", () => {
    const { container } = render(
      <ShellPanelRow label="标题" description="一行小字" />,
    );
    expect(screen.getByText("一行小字")).toBeInTheDocument();
    expect(hasClass(container.firstElementChild, "h-auto")).toBe(true);
  });

  /** `value` 为 `0` 是合法值，不能被当成「没给」。 */
  it.each([
    ["0", 0],
    ["空字符串", ""],
  ])("value 是 %s 时仍然渲染", (_name, value) => {
    const { container } = render(<ShellPanelRow label="计数" value={value} />);
    const spans = [...container.querySelectorAll("span")];
    expect(spans.some((s) => hasClass(s, "tabular-nums"))).toBe(true);
  });

  it("value 不给时不占那一格", () => {
    const { container } = render(<ShellPanelRow label="计数" />);
    const spans = [...container.querySelectorAll("span")];
    expect(spans.some((s) => hasClass(s, "tabular-nums"))).toBe(false);
  });
});

/* ── ShellPanelControlRow ─────────────────────────────────────────────────── */

describe("ShellPanelControlRow · 控件与上下行严格同列", () => {
  it("控件铺满内容列，图标在导引列", () => {
    const { container } = render(
      <ShellPanelControlRow icon="settings" label="密度">
        <select aria-label="密度">
          <option>默认</option>
        </select>
      </ShellPanelControlRow>,
    );
    const root = container.firstElementChild as HTMLElement;
    expect(hasClass(root, "px-sm")).toBe(true);
    expect(screen.getByLabelText("密度")).toBeInTheDocument();
  });

  /** `label` 是字符串时才当 tooltip——节点塞进 title 会变成 `[object Object]`。 */
  it("label 是字符串时才挂 title", () => {
    const a = render(
      <ShellPanelControlRow label="密度">
        <span>x</span>
      </ShellPanelControlRow>,
    );
    expect(a.container.firstElementChild).toHaveAttribute("title", "密度");
    a.unmount();

    const { container } = render(
      <ShellPanelControlRow label={<span>密度</span>}>
        <span>x</span>
      </ShellPanelControlRow>,
    );
    expect(container.firstElementChild).not.toHaveAttribute("title");
  });
});

/* ── ShellPanelMeterRow ───────────────────────────────────────────────────── */

describe("ShellPanelMeterRow · 百分比要夹紧", () => {
  const bar = (root: ParentNode) =>
    root.querySelector('[role="progressbar"]') as HTMLElement;

  it.each([
    [0, "0"],
    [50, "50"],
    [100, "100"],
  ])("正常值 %i 原样传给进度条", (percent, expected) => {
    const { container } = render(
      <ShellPanelMeterRow label="存储" percent={percent} />,
    );
    expect(bar(container)).toHaveAttribute("aria-valuenow", expected);
  });

  /**
   * **超出范围要夹紧**——进度条溢出容器不会报错，只会画出一条越界的色带
   * 盖住旁边的内容。用量类数据来自后端，`102%` 这种是常态而不是异常。
   */
  it.each([
    [-10, "0"],
    [150, "100"],
  ])("越界值 %i 夹到 %s", (percent, expected) => {
    const { container } = render(
      <ShellPanelMeterRow label="存储" percent={percent} />,
    );
    expect(bar(container)).toHaveAttribute("aria-valuenow", expected);
  });

  /** `NaN` / `Infinity` 归零——一个 NaN 宽度会让进度条整条消失。 */
  it.each([
    ["NaN", Number.NaN],
    ["Infinity", Number.POSITIVE_INFINITY],
    ["-Infinity", Number.NEGATIVE_INFINITY],
  ])("非有限值 %s 归零", (_name, percent) => {
    const { container } = render(
      <ShellPanelMeterRow label="存储" percent={percent} />,
    );
    expect(bar(container)).toHaveAttribute("aria-valuenow", "0");
  });

  /**
   * 用量文案是**成品字符串**，由调用方给——单位、进制、小数位、货币全是业务
   * 判断（字节按 1024、额度按千分位、金额按币种），DS 不做这些决定。
   */
  it("valueLabel 给了才渲染", () => {
    const a = render(
      <ShellPanelMeterRow label="存储" percent={50} valueLabel="5 / 10 GB" />,
    );
    expect(screen.getByText("5 / 10 GB")).toBeInTheDocument();
    a.unmount();

    const { container } = render(
      <ShellPanelMeterRow label="存储" percent={50} />,
    );
    const spans = [...container.querySelectorAll("span")];
    expect(spans.some((s) => hasClass(s, "tabular-nums"))).toBe(false);
  });

  it("valueLabel 是 0 时也渲染", () => {
    const { container } = render(
      <ShellPanelMeterRow label="存储" percent={0} valueLabel={0} />,
    );
    const spans = [...container.querySelectorAll("span")];
    expect(spans.some((s) => hasClass(s, "tabular-nums"))).toBe(true);
  });

  /**
   * `value` 与 `valueLabel` 是**两个槽位**：前者是一眼要看到的读数（条上方、
   * 大一号），后者是把这个数讲清楚的话（条下方）。合成一个槽位就只能同字号，
   * 而「300」和「已用 30% · 共 1000 分」本来就不该一样重。
   */
  it("value 与 valueLabel 各有位置，数字读数使用原子字号", () => {
    const { container } = render(
      <ShellPanelMeterRow
        label="AI Credits"
        percent={30}
        value="300"
        unit="分"
        valueLabel="已用 30% · 共 1000 分"
      />,
    );
    const read = screen.getByText("300");
    expect(hasClass(read, "text-title-lg")).toBe(true);
    expect(hasClass(read, "font-medium")).toBe(true);
    expect(screen.getByText("分")).toBeInTheDocument();
    expect(screen.getByText("已用 30% · 共 1000 分")).toBeInTheDocument();
    expect(
      hasClass(screen.getByText("已用 30% · 共 1000 分"), "whitespace-normal"),
    ).toBe(true);
    expect(
      hasClass(screen.getByText("已用 30% · 共 1000 分"), "break-words"),
    ).toBe(true);
    expect(
      hasClass(screen.getByText("已用 30% · 共 1000 分"), "text-right"),
    ).toBe(true);

    /* 读数排在进度条**前面**，用量文案排在**后面**——顺序本身是判据。 */
    const bar = container.querySelector('[role="progressbar"]') as HTMLElement;
    expect(
      read.compareDocumentPosition(bar) & Node.DOCUMENT_POSITION_FOLLOWING,
    ).toBeTruthy();
    expect(
      screen.getByText("已用 30% · 共 1000 分").compareDocumentPosition(bar) &
        Node.DOCUMENT_POSITION_PRECEDING,
    ).toBeTruthy();
  });

  /** 副行是可选的；不给就不渲染那一层——数元素不数文字（070 §4.3）。 */
  it("description 不给就不渲染那一层", () => {
    const a = render(
      <ShellPanelMeterRow label="存储" percent={10} description="workspace" />,
    );
    expect(screen.getByText("workspace")).toBeInTheDocument();
    a.unmount();

    render(<ShellPanelMeterRow label="存储" percent={10} />);
    expect(screen.queryByText("workspace")).not.toBeInTheDocument();
  });

  /**
   * 进度条在**右栏**而不是横跨整行：相邻几条的右缘要对齐、长度可比。
   * 变异「右栏改回 w-full 横跨」时这条挂。
   */
  it("进度条落在右栏里，不横跨整行", () => {
    const { container } = render(
      <ShellPanelMeterRow label="存储" percent={50} value="1" />,
    );
    const bar = container.querySelector('[role="progressbar"]') as HTMLElement;
    const col = bar.parentElement as HTMLElement;
    expect(hasClass(col, "w-2/5")).toBe(true);
    expect(hasClass(col, "w-1/2")).toBe(false);
    expect(hasClass(col, "items-end")).toBe(true);
  });
});

/* ── ShellPanelRow · 值的单位与强调档 ─────────────────────────────────────── */

describe("ShellPanelRow · 值的单位与语气", () => {
  /** 默认语气是小灰字——原有调用点一个字不改也该是这个样子。 */
  it("默认 muted：小灰字，不套底色块", () => {
    render(<ShellPanelRow label="语言" value="简体中文" />);
    const v = screen.getByText("简体中文");
    expect(hasClass(v, "text-body-small")).toBe(true);
    expect(hasClass(v, "bg-primary-muted")).toBe(false);
  });

  /**
   * `strong` 是给「这一行就是为了让人看这个数」的行用的（账户余额、本月账单）：
   * 大号纯数字，不套底色块。变异「strong 也走 muted 那支」时这条挂。
   */
  it("strong：18px 纯数字，不套底色块", () => {
    render(
      <ShellPanelRow label="账户余额" value="200.00" valueTone="strong" />,
    );
    const v = screen.getByText("200.00");
    expect(hasClass(v, "text-title-lg")).toBe(true);
    expect(hasClass(v, "bg-primary-muted")).toBe(false);
  });

  /**
   * 余额与存储同在一块面板里，数字高度、单位、对齐必须一模一样——两处是
   * **同一份渲染**。判据：读数、单位、以及包着它们的那一层，类名逐字相同。
   * 变异「任一处单独改字号 / 间距 / 对齐」时这条挂。
   */
  it("strong 的读数与 MeterRow 的读数同款", () => {
    const a = render(
      <ShellPanelRow
        label="账户余额"
        value="200.00"
        unit="RMB"
        valueTone="strong"
      />,
    );
    const rowValue = screen.getByText("200.00");
    const rowUnit = screen.getByText("RMB");
    const row = [
      rowValue.className,
      rowUnit.className,
      rowValue.parentElement!.className,
    ];
    a.unmount();

    render(
      <ShellPanelMeterRow label="Storage" percent={30} value="300" unit="MB" />,
    );
    const meterValue = screen.getByText("300");
    expect([
      meterValue.className,
      screen.getByText("MB").className,
      meterValue.parentElement!.className,
    ]).toEqual(row);
  });

  /**
   * 单位是**独立槽位**而不是让调用方拼进 value：拼成一个字符串就只能同色同
   * 字重，而单位本来该比数值轻一档。判据落在「单位不在数值块里」。
   */
  it("unit 单独成块，不落在数值块内", () => {
    render(
      <ShellPanelRow
        label="账户余额"
        value="200.00"
        unit="RMB"
        valueTone="strong"
      />,
    );
    const v = screen.getByText("200.00");
    const u = screen.getByText("RMB");
    expect(v.contains(u)).toBe(false);
    expect(hasClass(u, "text-label-small")).toBe(true);
  });

  it("不给 unit 就不渲染那一层", () => {
    render(<ShellPanelRow label="账户余额" value="200.00" />);
    expect(screen.queryByText("RMB")).not.toBeInTheDocument();
  });
});

/* ── ShellPanelSlots ──────────────────────────────────────────────────────── */

describe("ShellPanelSlots · 一排槽位", () => {
  const SLOTS = [
    { key: "a", src: "/badges/verified.png", label: "已解锁的", earned: true },
    { key: "b", src: "/badges/locked.svg", label: "没解锁的", earned: false },
  ];

  it("整排是 group 并带名", () => {
    render(<ShellPanelSlots label="账户标识" slots={SLOTS} />);
    expect(screen.getByRole("group", { name: "账户标识" })).toBeInTheDocument();
  });

  /** 每个槽位靠 `label` 认——它同时是 tooltip 与无障碍名。 */
  it("每个槽位都有名字，鼠标与读屏器都拿得到", () => {
    render(<ShellPanelSlots label="账户标识" slots={SLOTS} />);
    const earned = screen.getByLabelText("已解锁的");
    expect(earned).toHaveAttribute("title", "已解锁的");
  });

  /** Unlocked artwork keeps its color; locked artwork is muted. */
  it("已获得与未获得画得不一样", () => {
    render(<ShellPanelSlots label="账户标识" slots={SLOTS} />);
    const earned = screen.getByLabelText("已解锁的");
    const unearned = screen.getByLabelText("没解锁的");
    expect(hasClass(earned, "grayscale")).toBe(false);
    expect(hasClass(unearned, "opacity-muted")).toBe(true);
    expect(hasClass(unearned, "grayscale")).toBe(true);
  });

  it("image badges use their own 32px default with no icon inset or circle mask", () => {
    render(<ShellPanelSlots label="账户标识" slots={SLOTS} />);
    const group = screen.getByRole("group", { name: "账户标识" });
    const earned = screen.getByLabelText("已解锁的");
    expect(hasClass(group, "min-h-control-md")).toBe(true);
    expect(hasClass(earned, "size-media-xs")).toBe(true);
    expect(earned.querySelector("svg")).not.toBeNull();
    expect(
      earned.querySelector('[data-slot="account-marker-frame"]'),
    ).toHaveClass("size-full", "rounded-none");
  });

  it("空槽位和图片回退共用圆形占位，空槽提示只描述整排", () => {
    render(
      <ShellPanelSlots
        label="账户标识"
        slots={SLOTS}
        emptySlotLabel="空徽章位"
      />,
    );
    const group = screen.getByRole("group", { name: "账户标识" });
    expect(group).toHaveAccessibleDescription("空徽章位");
    const placeholders = group.querySelectorAll(
      '[data-slot="account-marker-placeholder"]',
    );
    const artwork = '[data-slot="account-marker-placeholder-artwork"]';
    const fallback = screen
      .getByRole("img", { name: "已解锁的" })
      .querySelector(artwork);
    expect(fallback).toHaveClass(
      "size-icon-md",
      "rounded-full",
      "bg-muted-foreground/10",
    );
    expect(placeholders).toHaveLength(3);
    for (const placeholder of placeholders) {
      expect(placeholder).toHaveAttribute("title", "空徽章位");
      expect(placeholder).toHaveAttribute("aria-hidden", "true");
      expect(placeholder.querySelector(artwork)?.outerHTML).toBe(
        fallback?.outerHTML,
      );
    }
  });
});

/* ── ShellScopeButton ─────────────────────────────────────────────────────── */

describe("ShellScopeButton · 当前范围", () => {
  it("ariaLabel 同时落成 aria-label 与 title", () => {
    render(<ShellScopeButton label="某某租户" ariaLabel="切换租户" />);
    expect(screen.getByRole("button", { name: "切换租户" })).toHaveClass(
      "h-icon-xl",
    );
    const btn = screen.getByRole("button", { name: "切换租户" });
    expect(btn).toHaveAttribute("aria-label", "切换租户");
    expect(btn).toHaveAttribute("title", "切换租户");
  });

  /** `aria-expanded` 是这个按钮的状态——它开的是一个面板，读屏器要知道开没开。 */
  it("aria-expanded 跟着 active 走", () => {
    const a = render(<ShellScopeButton label="x" ariaLabel="切换" active />);
    expect(screen.getByRole("button")).toHaveAttribute("aria-expanded", "true");
    a.unmount();

    render(<ShellScopeButton label="x" ariaLabel="切换" />);
    expect(screen.getByRole("button")).toHaveAttribute(
      "aria-expanded",
      "false",
    );
  });

  it("active 时上底色", () => {
    const { container } = render(
      <ShellScopeButton label="x" ariaLabel="切换" active />,
    );
    expect(hasClass(container.querySelector("button"), "bg-accent")).toBe(true);
  });

  /** 只作展示、不可点的场合传 `caret={false}`——一个不会展开的下拉角标是骗人的。 */
  it("caret 缺省画，传 false 不画", () => {
    const a = render(<ShellScopeButton label="x" ariaLabel="切换" />);
    const withCaret = a.container.querySelectorAll("svg").length;
    a.unmount();

    const { container } = render(
      <ShellScopeButton label="x" ariaLabel="切换" caret={false} />,
    );
    expect(container.querySelectorAll("svg").length).toBe(withCaret - 1);
  });

  it("icon 给了才画前置图标", () => {
    const a = render(
      <ShellScopeButton label="x" ariaLabel="切换" caret={false} />,
    );
    expect(a.container.querySelectorAll("svg")).toHaveLength(0);
    a.unmount();

    const { container } = render(
      <ShellScopeButton
        label="x"
        ariaLabel="切换"
        icon="settings"
        caret={false}
      />,
    );
    expect(container.querySelectorAll("svg")).toHaveLength(1);
  });

  it("compact 只显示简称和可选图标，不显示上下文或下拉角标", () => {
    const { container } = render(
      <ShellScopeButton
        appearance="compact"
        label="如影"
        contextLabel="默认工作区"
        ariaLabel="切换租户，当前如影"
        icon="buildings"
      />,
    );
    const button = screen.getByRole("button", { name: "切换租户，当前如影" });
    expect(button).toHaveClass("px-xs", "gap-xs");
    expect(button).toHaveTextContent("如影");
    expect(button).not.toHaveTextContent("默认工作区");
    expect(container.querySelectorAll("svg")).toHaveLength(1);
  });

  it("compact 简称入口打开完整资源面板，并支持 Escape 关闭和焦点返回", async () => {
    const user = userEvent.setup();
    render(
      <ShellResourceMenu
        trigger={{
          appearance: "compact",
          label: "如影",
          ariaLabel: "打开租户面板",
        }}
        header={{ title: "如影智能科技有限公司" }}
        resources={[{ label: "AI 点数", value: "1,000", percent: 30 }]}
        summary={<span>账单明细</span>}
      />,
    );
    const trigger = screen.getByRole("button", { name: "打开租户面板" });
    expect(trigger.querySelectorAll("svg")).toHaveLength(0);
    expect(trigger).toHaveAttribute("aria-expanded", "false");
    await user.click(trigger);
    expect(await screen.findByText("如影智能科技有限公司")).toBeVisible();
    expect(screen.getByText("AI 点数")).toBeVisible();
    expect(screen.getByText("账单明细")).toBeVisible();
    expect(trigger).toHaveAttribute("aria-expanded", "true");
    await user.keyboard("{Escape}");
    expect(trigger).toHaveAttribute("aria-expanded", "false");
    expect(trigger).toHaveFocus();
  });

  it("点一下回调", async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    render(<ShellScopeButton label="x" ariaLabel="切换" onClick={onClick} />);
    await user.click(screen.getByRole("button"));
    expect(onClick).toHaveBeenCalledTimes(1);
  });
});

/* ── ShellScopePanel ──────────────────────────────────────────────────────── */

describe("ShellScopePanel · 两级范围切换", () => {
  const GROUPS = [
    {
      key: "t1",
      icon: "buildings" as const,
      title: "租户甲",
      meta: "T-001",
      options: [
        {
          key: "w1",
          icon: "folder" as const,
          label: "工作区一",
          description: "默认",
        },
        { key: "w2", icon: "folder" as const, label: "工作区二" },
      ],
    },
    {
      key: "t2",
      icon: "buildings" as const,
      title: "租户乙",
      meta: "T-002",
      options: [{ key: "w3", icon: "folder" as const, label: "工作区三" }],
    },
  ];

  const render1 = (value?: string, onSelect?: (k: string) => void) =>
    render(
      <ShellScopePanel
        ariaLabel="切换范围"
        groups={GROUPS}
        {...(value ? { value } : {})}
        {...(onSelect ? { onSelect } : {})}
      />,
    );

  /**
   * 语义照 ShellLauncher / LocaleSelectPanel：menu + radio。
   * 单选语义写错不报错，只是读屏器把它念成一串互不相干的按钮。
   */
  it("是 menu，每项是 radio", () => {
    render1("w1");
    expect(
      screen.getByRole("radiogroup", { name: "切换范围" }),
    ).toBeInTheDocument();
    expect(screen.getAllByRole("radio")).toHaveLength(3);
  });

  /**
   * **选中态跨组唯一**——人一次只在一个范围里。变异「aria-checked 恒 true」或
   * 「每组各自算选中」时这条挂。
   */
  it("aria-checked 全局只有一个为真，且认的是 key 不是位置", () => {
    /*
     * 刻意选**组内第二项**：选第一项时，「全局按 key 取」与「取所在组的第一项」
     * 两种实现画出来一模一样——夹具本身分辨不了它们。这条初版用的就是第一项，
     * 于是「按组取第一项」那个变异全过（070 §4.2）。
     */
    render1("w2");
    const items = screen.getAllByRole("radio");
    const checked = items.filter(
      (el) => el.getAttribute("aria-checked") === "true",
    );
    expect(checked).toHaveLength(1);
    expect(checked[0]).toHaveTextContent("工作区二");
  });

  /** 另一组里的项被选中时，前一组一个都不亮。 */
  it("选中项在后一组时，前一组无选中", () => {
    render1("w3");
    const checked = screen
      .getAllByRole("radio")
      .filter((el) => el.getAttribute("aria-checked") === "true");
    expect(checked).toHaveLength(1);
    expect(checked[0]).toHaveTextContent("工作区三");
  });

  /** 不给 value 时一个都不选中——别默认点亮第一项。 */
  it("不给 value 时没有选中项", () => {
    render1();
    const items = screen.getAllByRole("radio");
    expect(
      items.every((el) => el.getAttribute("aria-checked") === "false"),
    ).toBe(true);
  });

  it("点某一项把它的 key 回给调用方", async () => {
    const user = userEvent.setup();
    const onSelect = vi.fn();
    render1("w1", onSelect);
    await user.click(screen.getByText("工作区二"));
    expect(onSelect).toHaveBeenCalledWith("w2");
  });

  /**
   * 组要有 role=group：读屏器线性念下来时分隔线与缩进都不存在，
   * 没有 group 就是一长串选项。
   */
  it("每个组是一个 role=group", () => {
    render1("w1");
    expect(screen.getAllByRole("group")).toHaveLength(2);
  });

  /**
   * **非当前组整体降调**：面板里同时列着好几个组，不降调的话「我在哪」要靠
   * 找那个可能在一屏之外的对勾。变异「tone 恒 default」时这条挂。
   */
  it("非当前组的标题降调，当前组不降", () => {
    render1("w1");
    expect(hasClass(screen.getByText("租户甲"), "text-foreground")).toBe(true);
    expect(hasClass(screen.getByText("租户乙"), "text-muted-foreground")).toBe(
      true,
    );
  });

  /** 组间画分隔线，且首组之前不画——否则面板顶部会多出一条线。 */
  it("两组之间一条分隔线，首组之前没有", () => {
    const { container } = render1("w1");
    expect(
      container.querySelectorAll('[data-orientation="horizontal"]'),
    ).toHaveLength(1);
  });

  it("disabled 的项不可点", async () => {
    const user = userEvent.setup();
    const onSelect = vi.fn();
    render(
      <ShellScopePanel
        ariaLabel="切换范围"
        value="w1"
        onSelect={onSelect}
        groups={[
          {
            key: "t1",
            title: "租户甲",
            options: [
              { key: "w1", label: "工作区一" },
              { key: "w9", label: "停用的", disabled: true },
            ],
          },
        ]}
      />,
    );
    await user.click(screen.getByText("停用的"));
    expect(onSelect).not.toHaveBeenCalled();
  });

  /**
   * 当前工作区使用品牌淡底，其他工作区保留普通动作样式。
   */
  it("只有当前工作区采用品牌淡底和品牌文字", () => {
    render1("w2");
    for (const el of screen.getAllByRole("radio")) {
      const selected = el.getAttribute("aria-checked") === "true";
      expect(hasClass(el, "bg-primary-muted")).toBe(selected);
      expect(hasClass(el, "text-primary-muted-foreground")).toBe(selected);
    }
  });

  /** 有没有副行都占同一档行高，否则同一组里单行项与双行项忽高忽低。 */
  it("单行项与双行项同一最小行高", () => {
    render1("w1");
    for (const el of screen.getAllByRole("radio")) {
      expect(hasClass(el, "min-h-control-lg")).toBe(true);
    }
  });

  /** 选中标记是圆形对勾（check-circle），不是细对勾。 */
  it("选中项尾部是 check-circle", () => {
    const probe = render(<Icon name="check-circle" size="md" />);
    const glyph = probe.container.querySelector("svg")!.innerHTML;
    probe.unmount();

    render1("w1");
    const checked = screen
      .getAllByRole("radio")
      .find((el) => el.getAttribute("aria-checked") === "true")!;
    expect([...checked.querySelectorAll("svg")].at(-1)!.innerHTML).toBe(glyph);
  });

  /**
   * 组标题用紧凑头部：图标不占 48px 标识列，组名才不会被推到比子项还靠右。
   * 变异「去掉 compact」时这条挂。
   */
  /**
   * 项文字与组名同列靠一条算术成立：组名起点 px-sm + 24 + gap-md，项文字起点
   * pl-md + px-sm + 16 + gap-xs，默认密度下两边都是 50px。任一项被改，
   * 对齐就静默失效——所以把参与算术的每一项都钉住。
   */
  it("scope panel can keep long titles visible", () => {
    render(<ShellPanelHeader title="如影智能科技有限公司" titleWrap />);
    expect(screen.getByText("如影智能科技有限公司")).toHaveClass(
      "whitespace-normal",
      "break-words",
    );
  });

  it("项图标 16px、图标与文字间距 gap-xs、项容器缩进 pl-md", () => {
    render1("w1");
    const item = screen.getAllByRole("radio")[0]!;
    expect(hasClass(item, "gap-xs")).toBe(true);
    expect(hasClass(item, "px-sm")).toBe(true);
    expect(hasClass(item.parentElement, "pl-md")).toBe(true);
    expect(
      item.querySelector("svg")!.getAttribute("class")!.split(" "),
    ).toContain("size-icon-sm");
  });

  it("组标题的图标不占标识列", () => {
    render1("w1");
    const group = screen.getAllByRole("group")[0]!;
    const icon = group.querySelector("svg")!;
    expect(hasClass(icon.parentElement, "w-media-sm")).toBe(false);
  });
});

/* ── 平铺外壳 ─────────────────────────────────────────────────────────────── */

/**
 * `ShellPanelSurface` 是 `ShellPanelContent` 的不弹层版本。两者的布局与表面
 * 必须一致——业务系统平铺出来的面板要与弹层里的逐像素同款，这是它存在的理由。
 */
describe("ShellPanelSurface", () => {
  const LAYOUT = ["flex", "w-80", "flex-col", "gap-md", "p-md"];
  const SURFACE = ["bg-popover", "ring-1", "ring-border", "rounded-md"];

  it("宽度、留白、段间距、表面与弹层外壳一致", () => {
    render(
      <Popover open>
        <PopoverTrigger>t</PopoverTrigger>
        <ShellPanelContent aria-label="弹层">x</ShellPanelContent>
      </Popover>,
    );
    const popover = screen.getByLabelText("弹层");
    const { container } = render(<ShellPanelSurface>y</ShellPanelSurface>);
    const flat = container.firstElementChild;
    for (const token of [...LAYOUT, ...SURFACE]) {
      expect(hasClass(flat, token)).toBe(true);
      expect(hasClass(popover, token)).toBe(true);
    }
  });

  /** 阴影是「浮在上面」的信号，平铺的面板没有浮起来。 */
  it("不带阴影", () => {
    const { container } = render(<ShellPanelSurface>y</ShellPanelSurface>);
    expect(container.firstElementChild?.className).not.toMatch(/shadow-/);
  });

  it("className 合并、其余属性透传", () => {
    render(
      <ShellPanelSurface className="EXTRA" aria-label="账户">
        y
      </ShellPanelSurface>,
    );
    const el = screen.getByLabelText("账户");
    expect(hasClass(el, "EXTRA")).toBe(true);
    expect(hasClass(el, "w-80")).toBe(true);
  });
});

/* ── ShellPanelMeterRow · 可点 ────────────────────────────────────────────── */

/**
 * 读数行（额度、存储）与普通行（余额、租户信息…）同在一块面板里，都要能点
 * 进控制台对应页面（owner 2026-09-25）。两者共用同一个外框，所以这里除了验
 * 「能点」，还验「点起来与普通行一样」。
 */
describe("ShellPanelMeterRow · 可点", () => {
  it("不给 href / onClick 时不可点，也没有角标", () => {
    const { container } = render(
      <ShellPanelMeterRow label="Storage" percent={30} value="300" />,
    );
    expect(screen.queryByRole("link")).not.toBeInTheDocument();
    expect(screen.queryByRole("button")).not.toBeInTheDocument();
    expect(container.querySelectorAll("svg")).toHaveLength(0);
  });

  it("给 href 是链接，带角标；newTab 补 rel", () => {
    render(
      <ShellPanelMeterRow
        label="Storage"
        percent={30}
        value="300"
        href="/console/storage"
        newTab
      />,
    );
    const link = screen.getByRole("link", { name: /Storage/ });
    expect(link).toHaveAttribute("href", "/console/storage");
    expect(link).toHaveAttribute("target", "_blank");
    expect(link).toHaveAttribute("rel", "noreferrer noopener");
    expect(link.querySelectorAll("svg").length).toBeGreaterThan(0);
  });

  it("给 onClick 是按钮，点了回调", async () => {
    const onClick = vi.fn();
    render(
      <ShellPanelMeterRow label="AI Credits" percent={30} onClick={onClick} />,
    );
    await userEvent.click(screen.getByRole("button", { name: /AI Credits/ }));
    expect(onClick).toHaveBeenCalledTimes(1);
  });

  it("chevron={false} 可关掉角标", () => {
    render(
      <ShellPanelMeterRow
        label="Storage"
        percent={30}
        href="/console/storage"
        chevron={false}
      />,
    );
    expect(
      screen.getByRole("link", { name: /Storage/ }).querySelectorAll("svg"),
    ).toHaveLength(0);
  });

  /**
   * 与普通行同一个外框：悬停、焦点、圆角来自同一处。判据是两者的链接外框
   * 除了各自的布局类，交互相关的类名一致。
   */
  it("可点时外框的交互样式与 ShellPanelRow 一致", () => {
    const a = render(
      <ShellPanelRow label="账户余额" href="/console/billing" value="1" />,
    );
    const rowClasses = new Set(
      screen.getByRole("link").className.split(" ").filter(Boolean),
    );
    a.unmount();
    render(
      <ShellPanelMeterRow
        label="Storage"
        percent={30}
        href="/console/storage"
      />,
    );
    const meterClasses = new Set(
      screen.getByRole("link").className.split(" ").filter(Boolean),
    );
    const interaction = [...rowClasses].filter((c) =>
      /^(hover:|focus-visible:|active:|rounded|transition)/.test(c),
    );
    expect(interaction.length).toBeGreaterThan(0);
    for (const c of interaction) expect(meterClasses.has(c)).toBe(true);
  });
});

/* ── ShellPanelHeader · 紧凑档 ────────────────────────────────────────────── */

describe("ShellPanelHeader · compact", () => {
  /** 缺省仍占标识列：面板顶部的头部与各行图标同列，不因新参数改变。 */
  it("缺省时图标占 48px 标识列", () => {
    const { container } = render(
      <ShellPanelHeader lead="icon" icon="buildings" title="租户" />,
    );
    expect(
      hasClass(container.querySelector("svg")!.parentElement, "w-media-sm"),
    ).toBe(true);
  });

  it("compact 时图标不占标识列", () => {
    const { container } = render(
      <ShellPanelHeader lead="icon" icon="buildings" title="租户" compact />,
    );
    expect(
      hasClass(container.querySelector("svg")!.parentElement, "w-media-sm"),
    ).toBe(false);
  });
});

describe("resource summary panel and paired trigger", () => {
  const props = {
    header: { title: "Current scope" },
    resourcesTitle: "Resources",
    resources: [
      {
        label: "Credits",
        value: "1,000",
        percent: 30,
        valueLabel: "Used 300 · 30% · 2 applications",
      },
    ],
  };
  it("keeps summary optional and shows usage details on hover", async () => {
    const user = userEvent.setup();
    render(<ShellResourcePanel {...props} />);
    expect(screen.getByText("1,000")).toBeInTheDocument();
    expect(
      screen.queryByText("Used 300 · 30% · 2 applications"),
    ).not.toBeVisible();
    await user.hover(screen.getByLabelText("Used 300 · 30% · 2 applications"));
    expect(await screen.findByRole("tooltip")).toHaveTextContent("30%");
  });
  it("trigger opens the same panel anatomy, and selecting a destination closes it", async () => {
    const user = userEvent.setup(),
      action = vi.fn();
    render(
      <ShellResourceMenu
        {...props}
        trigger={{ label: "Scope", ariaLabel: "Open resource summary" }}
        summary={<span>Management summary</span>}
        actions={<ShellPanelRow label="Destination" onClick={action} />}
      />,
    );
    expect(screen.queryByText("Current scope")).not.toBeInTheDocument();
    await user.click(
      screen.getByRole("button", { name: "Open resource summary" }),
    );
    expect(screen.getByText("Current scope")).toBeInTheDocument();
    expect(screen.getByText("Management summary")).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Destination" }));
    expect(action).toHaveBeenCalledOnce();
    expect(screen.queryByText("Current scope")).not.toBeInTheDocument();
  });
});

it("linked resource readouts also expose their usage tooltip to keyboard focus", async () => {
  const user = userEvent.setup();
  render(
    <ShellResourcePanel
      header={{ title: "Scope" }}
      resources={[
        {
          label: "Quota",
          value: "1000",
          percent: 30,
          valueLabel: "Used 300 / 1000",
          href: "#quota",
        },
      ]}
    />,
  );
  await user.tab();
  expect(screen.getByRole("link")).toHaveFocus();
  await user.tab();
  expect(screen.getByLabelText("Used 300 / 1000")).toHaveFocus();
  expect(await screen.findByRole("tooltip")).toHaveTextContent(
    "Used 300 / 1000",
  );
});

it("the same ShellScopePanel owns optional trigger presentation and closes after selection", async () => {
  const user = userEvent.setup(),
    select = vi.fn();
  render(
    <ShellScopePanel
      trigger={<button>Switch scope</button>}
      ariaLabel="Scope picker"
      value="a"
      onSelect={select}
      groups={[
        {
          key: "organization",
          title: "Organization",
          options: [
            { key: "a", label: "Workspace A" },
            { key: "b", label: "Workspace B" },
          ],
        },
      ]}
    />,
  );
  expect(screen.queryByRole("radiogroup")).not.toBeInTheDocument();
  await user.click(screen.getByRole("button", { name: "Switch scope" }));
  expect(
    screen.getByRole("dialog", { name: "Scope picker" }),
  ).toBeInTheDocument();
  await user.click(screen.getByRole("radio", { name: "Workspace B" }));
  expect(select).toHaveBeenCalledWith("b");
  expect(
    screen.queryByRole("dialog", { name: "Scope picker" }),
  ).not.toBeInTheDocument();
});

it("the adjacent picker can be controlled and shows a status when groups are absent", async () => {
  const user = userEvent.setup();
  const onOpenChange = vi.fn();
  const picker = {
    trigger: <button>Switch scope</button>,
    ariaLabel: "Scope picker",
    placement: "adjacent",
    groups: [],
    emptyContent: <p role="status">Loading workspaces</p>,
    onOpenChange,
  } as const;
  const { rerender } = render(<ShellScopePanel {...picker} open={false} />);
  await user.click(screen.getByRole("button", { name: "Switch scope" }));
  expect(onOpenChange).toHaveBeenCalledWith(true);
  expect(screen.queryByRole("dialog", { name: "Scope picker" })).toBeNull();
  rerender(<ShellScopePanel {...picker} open />);
  expect(screen.getByRole("status")).toHaveTextContent("Loading workspaces");
  expect(screen.queryByRole("radiogroup")).toBeNull();
  await user.keyboard("{Escape}");
  expect(onOpenChange).toHaveBeenLastCalledWith(false);
});

it("account marker capacity is bounded, missing items keep stable placeholders", () => {
  const { container, rerender } = render(
    <ShellPanelSlots
      label="Markers"
      capacity={4}
      slots={[{ key: "one", src: "/badges/one.jpg", label: "One" }]}
    />,
  );
  expect(
    container.querySelector('[data-slot="account-marker-slots"]')?.children,
  ).toHaveLength(4);
  expect(
    container.querySelectorAll('[data-slot="account-marker-placeholder"]'),
  ).toHaveLength(3);
  rerender(
    <ShellPanelSlots
      label="Markers"
      slots={Array.from({ length: 8 }, (_, i) => ({
        key: String(i),
        src: `/badges/${i}.svg`,
        label: String(i),
      }))}
    />,
  );
  expect(
    container.querySelector('[data-slot="account-marker-slots"]')?.children,
  ).toHaveLength(5);
});

it("standard panel row works as the shared scope popover trigger", async () => {
  const user = userEvent.setup();
  render(
    <ShellScopePanel
      ariaLabel="Scope"
      value="a"
      groups={[
        {
          key: "tenant",
          title: "Tenant",
          options: [{ key: "a", label: "Workspace" }],
        },
      ]}
      trigger={
        <ShellPanelRow icon="arrow-left-right" label="Switch tenant" chevron />
      }
    />,
  );
  const trigger = screen.getByRole("button", { name: "Switch tenant" });
  expect(trigger).toHaveClass("gap-md", "px-sm");
  await user.click(trigger);
  expect(screen.getByRole("dialog", { name: "Scope" })).toBeInTheDocument();
});
it("panel identity copy shares title-default and body-default typography", () => {
  const { container } = render(
    <ShellPanelHeader
      lead="logo"
      avatarSrc="/logo.png"
      title="Organization"
      metaRows={[{ key: "workspace", content: "Workspace" }]}
    />,
  );
  expect(container.querySelector('[data-slot="identity-name"]')).toHaveClass(
    "text-title-default",
  );
  expect(
    container.querySelector('[data-slot="identity-secondary"]'),
  ).toHaveClass("text-body-small");
});

it("resource summaries omit the resource section when the host supplies only summary content", () => {
  render(
    <ShellResourcePanel
      header={{ title: "Scope", lead: "icon", icon: "buildings" }}
      resources={[]}
      resourcesTitle="Empty resources"
      summary={<p>Host resource state</p>}
    />,
  );
  expect(screen.queryByText("Empty resources")).not.toBeInTheDocument();
  expect(screen.getByText("Host resource state")).toBeInTheDocument();
});
