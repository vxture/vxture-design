/**
 * NativeSelect.tsx - 原生 `<select>`，外观与 `Input` 对齐。
 * @package @vxture/design-ui
 * @layer Presentation
 * @category Components - Form
 *
 * 与 `Select`（Radix）并存而非二选一：Radix 那件把列表渲染进 portal，拿不到原生下拉
 * 的行为——移动端的系统选择器、表单原生提交、以及密集筛选行里不值得为一个下拉付出
 * portal 代价的场合，都要这一件。
 *
 * 本目录余下的件都是组合件，这一件是唯一的基础控件：`ui/` 只收上游有对应件的组件，
 * 而 shadcn 上游没有原生 select。
 *
 * 原实现挂 `.vx-input .vx-select-trigger` 两个已退役类，等于完全无样式；此处按 Input
 * 的尺度与焦点表现重写，并自绘箭头（原生箭头不跟随主题）。
 */

import * as React from "react";
import { cn } from "../../../utils/cn";
import { Icon } from "../../../icons";
import {
  controlIconSize,
  controlHeight,
  controlPadding,
  controlMobileValue,
  controlValue,
  type ControlSize,
  interactive,
  invalid,
} from "../../../styles/recipes";

export interface NativeSelectProps extends Omit<
  React.SelectHTMLAttributes<HTMLSelectElement>,
  "size"
> {
  /** Semantic control size; numeric native list size is available as htmlSize. */
  readonly size?: ControlSize;
  readonly htmlSize?: number;
  /**
   * 包裹层（相对定位容器）的类。宽度必须落在这里而不是 select 上——
   * 箭头图标锚定包裹层右缘，只收窄 select 会让箭头脱位（2026-08-03 opera 实测）。
   */
  readonly wrapperClassName?: string;
}

export const NativeSelect = React.forwardRef<
  HTMLSelectElement,
  NativeSelectProps
>(function NativeSelect(
  { className, wrapperClassName, children, size = "md", htmlSize, ...props },
  ref,
) {
  return (
    <span
      data-slot="native-select-wrapper"
      className={cn(
        "relative inline-flex w-full items-center",
        wrapperClassName,
      )}
    >
      <select
        ref={ref}
        data-slot="native-select"
        data-size={size}
        size={htmlSize}
        className={cn(
          // 右内距只需让开箭头,不该多占:箭头锚在右缘 right-sm(10px)、宽 16px,占 10–26px;
          // pr-xl(32px)把文字裁到距右缘 32px,与箭头留 6px 净空,足够。
          // 曾短暂加到 pr-2xl(40px)想治 arche /admins 的「箭头压字」,方向错了:那其实是字号偏大
          // 默认 body 把值撑长、在 basis-media-xl(96px)窄框里溢出——已由 FilterBar 压字号根治。
          // pr-2xl 反倒白吃 8px 文字宽,把刚好放得下的值又挤出界(owner 2026-09-02 实测)。回 pr-xl。
          "flex w-full min-w-0 appearance-none rounded-md border border-control-border",
          "bg-transparent shadow-raised dark:bg-input/30",
          "scheme-light dark:scheme-dark [&_option]:bg-popover [&_option]:text-foreground [&_optgroup]:bg-popover [&_optgroup]:text-foreground",
          controlHeight[size],
          controlPadding[size],
          controlValue[size],
          controlMobileValue[size],
          "max-md:leading-tight",
          "pr-xl text-foreground",
          interactive,
          invalid,
          "disabled:cursor-not-allowed",
          className,
        )}
        {...props}
      >
        {children}
      </select>
      <Icon
        name="chevron-down"
        size={controlIconSize[size]}
        aria-hidden="true"
        className="pointer-events-none absolute right-sm text-muted-foreground"
      />
    </span>
  );
});

NativeSelect.displayName = "NativeSelect";
