/**
 * NativeSelect.tsx - 原生 `<select>`，外观与 `Input` 对齐。
 * @package @vxture/design-ui
 * @layer Presentation
 * @category Components - Form
 *
 * 与 `Select`（Base UI）并存而非二选一：Base UI 那件把列表渲染进 portal，拿不到原生下拉
 * 的行为——移动端的系统选择器、表单原生提交、以及密集筛选行里不值得为一个下拉付出
 * portal 代价的场合，都要这一件。
 *
 * shadcn 已提供 NativeSelect。本件保留相同原生 select 基础，附加 DS 尺寸与兼容参数。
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
  {
    className,
    wrapperClassName,
    children,
    size = "default",
    htmlSize,
    ...props
  },
  ref,
) {
  return (
    <span
      data-slot="native-select-wrapper"
      style={
        {
          "--native-select-icon": `${controlIconSize[size]}px`,
        } as React.CSSProperties
      }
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
          // Reserve the actual arrow width plus density-aware inset and clearance.
          "flex w-full min-w-0 appearance-none rounded-md border border-control-border hover:not-disabled:not-focus-within:not-aria-invalid:border-stroke-emphasis",
          "bg-transparent shadow-raised dark:bg-input/30",
          "scheme-light dark:scheme-dark [&_option]:bg-popover [&_option]:text-foreground [&_optgroup]:bg-popover [&_optgroup]:text-foreground",
          controlHeight[size],
          controlPadding[size],
          controlValue[size],
          controlMobileValue[size],
          "max-md:leading-tight",
          "pr-[calc(var(--space-sm)+var(--native-select-icon)+var(--space-2xs))] text-foreground",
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
