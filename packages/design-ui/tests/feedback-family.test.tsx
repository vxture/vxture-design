/**
 * 反馈族：`Spinner` / `Avatar` / `ResultPageTemplate`。
 *
 * 三件共享的是**「什么时候该说话，什么时候该闭嘴」**：转圈在有文案时才播报、
 * 头像的兜底在图片加载不出来时才现身、结果页的图标缺省跟着语气走。
 * 这一类判断写反不报错，只是读屏器要么什么都不说、要么把同一件事说两遍。
 */

import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import {
  Spinner,
  SPINNER_SIZES,
} from "../src/components/base/feedback/Spinner";
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
  UserAvatar,
} from "../src/components/base/display/Avatar";
import { Progress } from "../src/components/base/feedback/Progress";

/* ── Spinner ──────────────────────────────────────────────────────────────── */

describe("Spinner · 有文案才说话", () => {
  /**
   * **不给 `label` 时整体 `aria-hidden`。**
   *
   * 转圈旁边必然还有别的文字在说明发生了什么——按钮文案（「保存中…」）、行内提示。
   * 让读屏器把这个图形也念一遍是噪音，而噪音会让人关掉读屏器的辅助提示。
   */
  it("不给 label：无角色、整体 aria-hidden", () => {
    const { container } = render(<Spinner />);
    const root = container.firstElementChild as HTMLElement;
    expect(root).toHaveAttribute("aria-hidden", "true");
    expect(root).not.toHaveAttribute("role");
    expect(screen.queryByRole("status")).not.toBeInTheDocument();
  });

  /** 给了 `label` 才以 `status` 播报，并渲染一段只给读屏器的文本。 */
  it("给了 label：status 角色 + sr-only 文本，且不再 aria-hidden", () => {
    const { container } = render(<Spinner label="正在保存" />);
    const root = container.firstElementChild as HTMLElement;
    expect(root).toHaveAttribute("role", "status");
    expect(root).not.toHaveAttribute("aria-hidden");

    const srOnly = screen.getByText("正在保存");
    expect(srOnly.className).toContain("sr-only");
  });

  /**
   * **文案是产品的话，DS 不带默认值。**给一个「加载中」的缺省等于替产品决定了
   * 语言和措辞——而这一句会出现在读屏用户的耳朵里，不是随手能改的装饰。
   */
  it("不给 label 时没有任何兜底文案", () => {
    const { container } = render(<Spinner />);
    expect(container.textContent).toBe("");
  });

  it.each(SPINNER_SIZES)("size=%s 落到图标上", (size) => {
    const { container } = render(<Spinner size={size} />);
    const svg = container.querySelector("svg") as SVGElement;
    expect(svg).not.toBeNull();
    expect(svg.getAttribute("class")).toContain("animate-spin");
  });

  it("不同档位的图标尺寸类不同", () => {
    const xs = render(<Spinner size="xs" />);
    const xsCls = (
      xs.container.querySelector("svg") as SVGElement
    ).getAttribute("class");
    xs.unmount();

    const xl = render(<Spinner size="xl" />);
    expect(
      (xl.container.querySelector("svg") as SVGElement).getAttribute("class"),
    ).not.toBe(xsCls);
  });

  it("不给 size 时是 md", () => {
    const explicit = render(<Spinner size="md" />);
    const mdCls = (
      explicit.container.querySelector("svg") as SVGElement
    ).getAttribute("class");
    explicit.unmount();

    const implicit = render(<Spinner />);
    expect(
      (implicit.container.querySelector("svg") as SVGElement).getAttribute(
        "class",
      ),
    ).toBe(mdCls);
  });

  /** 档位是图标刻度的**子集**，编译期对账——图标刻度改档这里跟着报错。 */
  it("档位表就是那五档", () => {
    expect([...SPINNER_SIZES]).toEqual(["xs", "sm", "md", "lg", "xl"]);
  });
});

/* ── Avatar ───────────────────────────────────────────────────────────────── */

describe("Avatar · 兜底在图片起不来时接管", () => {
  /**
   * jsdom 不加载图片，`AvatarImage` 因此永远停在 loading 态——**这正好是真实
   * 世界里最常见的那一帧**：头像 URL 挂了、还没下完、或者用户根本没设头像。
   * Radix 在这一帧渲染 `AvatarFallback`。
   */
  it("图片起不来时出兜底", () => {
    render(
      <Avatar>
        <AvatarImage src="https://example.invalid/a.png" alt="头像" />
        <AvatarFallback>VX</AvatarFallback>
      </Avatar>,
    );
    expect(screen.getByText("VX")).toBeInTheDocument();
    expect(screen.queryByAltText("头像")).not.toBeInTheDocument();
  });

  it("只给兜底也成立", () => {
    render(
      <Avatar>
        <AvatarFallback>VX</AvatarFallback>
      </Avatar>,
    );
    expect(screen.getByText("VX")).toBeInTheDocument();
  });

  /** 圆形与裁切写在根上——图片再宽也不会溢出那个圆。 */
  it("根节点自己裁切成圆", () => {
    const { container } = render(
      <Avatar>
        <AvatarFallback>VX</AvatarFallback>
      </Avatar>,
    );
    const root = container.firstElementChild as HTMLElement;
    expect(root.className).toContain("rounded-full");
    expect(root.className).toContain("overflow-hidden");
    expect(root.className).toContain("shrink-0");
  });

  it("兜底铺满整个圆，不是居中一小块", () => {
    render(
      <Avatar>
        <AvatarFallback>VX</AvatarFallback>
      </Avatar>,
    );
    const fb = screen.getByText("VX");
    expect(fb.className).toContain("h-full");
    expect(fb.className).toContain("w-full");
    expect(fb.className).toContain("rounded-full");
  });

  it("className 可加不可减", () => {
    const { container } = render(
      <Avatar className="size-media-md">
        <AvatarFallback>VX</AvatarFallback>
      </Avatar>,
    );
    const root = container.firstElementChild as HTMLElement;
    expect(root.className).toContain("size-media-md");
    expect(root.className).toContain("rounded-full");
  });
});

describe("UserAvatar · 没有头像就出剪影", () => {
  /**
   * ⚠ **`src` 那一支在 jsdom 里观察不到。**
   *
   * Radix 的 `AvatarImage` 在图片**加载成功之前根本不进 DOM**，而 jsdom 从不加载
   * 图片。于是「给了 src」与「没给 src」渲染出来的 DOM 一模一样——实测两条变异
   * （有 src 也不渲染 img / 无 src 也渲染 img）都不变红。
   *
   * 所以这一节**不断言 `<img>` 在不在**：那种断言无论代码对错都通过，是装饰
   * （070 §3.1）。能钉住的是剪影那一支：可访问名、染色方式、清空 src 之后仍在。
   */
  it("不给 src 时出剪影", async () => {
    // Radix 的 AvatarFallback 即使 delay={0} 也走一拍定时器，要等它出来
    const { container } = render(<UserAvatar />);
    await screen.findByLabelText("User avatar");
    expect(container.querySelector("svg")).not.toBeNull();
  });

  /**
   * 剪影用 `fill: currentColor`，由宿主按状态染色——这正是它做成内联组件而不是
   * 一张外链图片的原因：`<img>` 继承不了 `currentColor`。
   */
  it("剪影跟着文字色走", async () => {
    const { container } = render(<UserAvatar />);
    await screen.findByLabelText("User avatar");
    const root = container.firstElementChild as HTMLElement;
    expect(root.className).toContain("text-muted-foreground");
    const svg = container.querySelector("svg") as SVGElement;
    expect(svg.getAttribute("fill")).toBe("currentColor");
  });

  it("default artwork changes semantic color with confirmed presence", async () => {
    const { container, rerender } = render(<UserAvatar online alt="Member" />);
    await screen.findByLabelText("Member");
    let artwork = container.querySelector('[data-slot="avatar-default"]');
    expect(artwork).toHaveAttribute("data-presence", "online");
    expect(artwork).toHaveClass("size-full");
    expect(artwork).toHaveAttribute("data-tone", "brand");
    expect(artwork?.querySelectorAll("circle")).toHaveLength(2);
    expect(artwork?.querySelectorAll("rect")).toHaveLength(1);
    rerender(<UserAvatar online={false} alt="Member" />);
    artwork = container.querySelector('[data-slot="avatar-default"]');
    expect(artwork).toHaveAttribute("data-presence", "offline");
    expect(artwork).toHaveAttribute("data-tone", "neutral");
  });

  it("兜底带可访问名，alt 可覆盖", async () => {
    const a = render(<UserAvatar />);
    expect(await screen.findByLabelText("User avatar")).toBeInTheDocument();
    a.unmount();

    render(<UserAvatar alt="张三的头像" />);
    expect(await screen.findByLabelText("张三的头像")).toBeInTheDocument();
  });

  /**
   * `key={src}` 是为了**强制重挂载**：Radix 把「图片加载成功了没有」存在自己的
   * 状态里，src 从 URL 变成 null 时不重挂载，那个「已加载」还留着——兜底剪影
   * 因此不出来，用户看到一个空框（件的头注记着这件事）。
   *
   * ⚠ 同上，**机制那一半 jsdom 重现不了**（图片从来没「加载成功」过），拿掉
   * `key` 这条不变红。它钉的是「src 清掉之后剪影在」这个结果。
   */
  it("src 从 URL 清成 null 之后，剪影仍在", async () => {
    const { container, rerender } = render(
      <UserAvatar src="https://example.invalid/a.png" alt="头像" />,
    );
    rerender(<UserAvatar alt="头像" />);
    await screen.findByLabelText("头像");
    expect(container.querySelector("svg")).not.toBeNull();
  });
});

/* ── Progress ─────────────────────────────────────────────────────────────── */

describe("Progress · 取值要同时进语义与位移", () => {
  const bar = (root: ParentNode) =>
    root.querySelector('[role="progressbar"]') as HTMLElement;
  const fill = (root: ParentNode) =>
    root.querySelector('[data-slot="progress-indicator"]') as HTMLElement;

  /**
   * **`value` 必须传回 Radix Root。**
   *
   * 上游 shadcn 把 `value` 从 props 里解构走之后只拿它算 transform，忘了传回
   * Root。后果不在屏幕上：色条画得好好的，但 Radix 认不出取值，整条进度条对
   * 读屏器永远是 `indeterminate`——看得见「70%」，听到的是「正在忙」。
   * 这一条 2023 年就在 shadcn 仓里挂着，本仓直接照抄了它。
   */
  it("有取值时报出 aria-valuenow，而不是一直「未定」", () => {
    const { container } = render(<Progress value={70} />);
    expect(bar(container)).toHaveAttribute("aria-valuenow", "70");
    expect(bar(container)).toHaveAttribute("data-progressing");
  });

  it("满值时状态是「已完成」", () => {
    const { container } = render(<Progress value={100} />);
    expect(bar(container)).toHaveAttribute("aria-valuenow", "100");
    expect(bar(container)).toHaveAttribute("data-complete");
  });

  /** 不给取值才是真的「未定」——加载条不知道总量时用得上。 */
  it("不给取值时才是未定态", () => {
    const { container } = render(<Progress value={null} />);
    expect(bar(container)).not.toHaveAttribute("aria-valuenow");
    expect(bar(container)).toHaveAttribute("data-indeterminate");
  });

  it("位移跟着取值走", () => {
    const a = render(<Progress value={0} />);
    expect(fill(a.container).style.width).toBe("0%");
    a.unmount();

    const b = render(<Progress value={25} />);
    expect(fill(b.container).style.width).toBe("25%");
    b.unmount();

    const { container } = render(<Progress value={100} />);
    expect(fill(container).style.width).toBe("100%");
  });

  /**
   * **`max` 不是 100 时位移要折算。**
   *
   * 写死 `100 - value` 的话，`max={50} value={25}` 会画在四分之一处，而
   * `aria-valuenow` 说的是一半——同一条进度条，眼睛和读屏器给出两个答案。
   */
  it("max 不是 100 时按比例折算", () => {
    const { container } = render(<Progress value={25} max={50} />);
    expect(bar(container)).toHaveAttribute("aria-valuenow", "25");
    expect(bar(container)).toHaveAttribute("aria-valuemax", "50");
    expect(fill(container).style.width).toBe("50%");
  });

  /** 认不出的取值画空条，不画越界色带。 */
  it("非有限值当作空条", () => {
    const { container } = render(<Progress value={Number.NaN} />);
    expect(bar(container)).toHaveAttribute("data-indeterminate");
    expect(bar(container)).not.toHaveAttribute("aria-valuenow");
    expect(fill(container).style.width).toBe("");
  });
});
