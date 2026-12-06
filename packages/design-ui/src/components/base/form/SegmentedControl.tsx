/**
 * SegmentedControl.tsx - 一组互斥选项，选中项就地高亮。
 * @package @vxture/design-ui
 * @layer Presentation
 * @category Components - Pattern
 *
 * 取代 `PageSizePicker` 与 `ViewModeSwitch`——两者形状完全相同（一串按钮、一个选中），
 * 只是一个装数字、一个装图标。合成一件后"每页条数"与"列表/卡片"分别退回调用方的
 * 一行 items。
 *
 * 语义用 radiogroup 而非 group：这是单选，键盘用户应当能用方向键在选项间移动。
 * 选中态由本件画（托起的底色片），不再靠调用方挂 `.is-active`——那个类随遗留样式层
 * 一并删除后，两件的选中态实际已经不可见。
 */

import * as React from "react";
import { RadioGroup as BaseRadioGroup } from "@base-ui/react/radio-group";
import { Radio as BaseRadio } from "@base-ui/react/radio";
import { cn } from "../../../utils/cn";
import {
  controlContent,
  type ControlSize,
  interactive,
} from "../../../styles/recipes";
import { Icon, type IconName } from "../../../icons";

export type SegmentedControlSize = ControlSize;

/**
 * 高度挂在**容器**上、分段 `h-full` 撑满，而不是给每个分段定高再靠容器内边距
 * 撑开。后者会让控件的实际高度变成"分段高 + 2×内边距"这样一个算出来的数
 * （例如分段高再叠两侧内边距），跟同处一行的 Button 与 NativeSelect
 * 永远差几个像素，排在一起参差不齐。定在容器上之后，
 * `h-control-*` 是多少，控件就是多少。
 */
const BY_SIZE: Record<SegmentedControlSize, { root: string; item: string }> = {
  xs: {
    root: "h-control-xs",
    item: `min-w-control-xs px-xs ${controlContent.xs}`,
  },
  lg: {
    root: "h-control-lg",
    item: `min-w-control-lg px-md ${controlContent.lg}`,
  },
  xl: {
    root: "h-control-xl",
    item: `min-w-control-xl px-lg ${controlContent.xl}`,
  },
  sm: {
    root: "h-control-sm",
    item: `min-w-control-sm px-xs ${controlContent.sm}`,
  },
  default: {
    root: "h-control-md",
    item: `min-w-control-md px-sm ${controlContent.default}`,
  },
  md: {
    root: "h-control-md",
    item: `min-w-control-md px-sm ${controlContent.md}`,
  },
};

export interface SegmentedControlItem<TValue extends string | number> {
  readonly value: TValue;
  readonly label?: React.ReactNode;
  readonly icon?: IconName;
  /** 只有图标时必须给，否则读屏没有可念的名字。 */
  readonly ariaLabel?: string;
  /** 该档的条数，渲染成标签后的小徽标。 */
  readonly count?: number;
  readonly disabled?: boolean;
  readonly title?: string;
  readonly description?: string;
}

export interface SegmentedControlProps<TValue extends string | number> {
  readonly items: readonly SegmentedControlItem<TValue>[];
  readonly value: TValue;
  readonly onChange: (value: TValue) => void;
  readonly size?: SegmentedControlSize;
  /** Shell preference recipe: stable 32px controls with inset selection and compact labels. */
  readonly variant?: "default" | "preference";
  /** Independent rounded segments or a connected control with square internal seams. */
  readonly appearance?: "rounded" | "joined";
  /**
   * 撑满可用宽度，各分段等宽。默认 false（宽度随内容），适合工具条里跟别的
   * 控件并排；表单里独占一行时置 true，否则控件缩在左边、右侧留一大片空白，
   * 与同栏的输入框/下拉右边缘对不齐。
   */
  readonly fill?: boolean;
  readonly ariaLabel?: string;
  readonly className?: string;
}

function selectedClasses(
  active: boolean,
  appearance: "rounded" | "joined",
  count = false,
) {
  if (!active)
    return count
      ? "bg-surface-2 text-muted-foreground"
      : "text-muted-foreground hover:bg-accent hover:text-foreground";
  if (count)
    return appearance === "joined"
      ? "bg-primary-muted-strong text-primary-muted-foreground"
      : "bg-primary-foreground/15 text-primary-foreground";
  return appearance === "joined"
    ? "bg-primary-muted-active text-primary-muted-foreground dark:text-foreground"
    : "bg-primary text-primary-foreground shadow-xs";
}

function segmentIconSize(
  variant: "default" | "preference",
  size: SegmentedControlSize,
) {
  if (variant === "preference" || size === "sm") return "sm";
  return size === "xs" ? "xs" : "md";
}

function SegmentedControl<TValue extends string | number>({
  items,
  value,
  onChange,
  size = "default",
  variant = "default",
  appearance = "rounded",
  fill = false,
  ariaLabel,
  className,
}: SegmentedControlProps<TValue>) {
  return (
    <BaseRadioGroup
      value={value}
      onValueChange={(next) => onChange(next)}
      data-slot="segmented-control"
      data-size={size}
      data-variant={variant}
      data-appearance={appearance}
      {...(ariaLabel ? { "aria-label": ariaLabel } : {})}
      className={cn(
        // A quiet borderless track with concentric 10px/8px radii and a fixed 2px inset.
        // Geometry stays independent from density and text preferences.
        "flex items-stretch bg-surface-3",
        appearance === "joined"
          ? "gap-0 rounded-md p-0 inset-ring inset-ring-border/35"
          : "gap-(--border-width-thin) rounded-lg p-(--border-width-medium)",
        fill ? "w-full" : "inline-flex",
        variant === "preference" ? "h-control-md" : BY_SIZE[size].root,
        variant === "preference" && "inset-ring inset-ring-stroke-outline",
        className,
      )}
    >
      {items.map((item) => {
        const active = item.value === value;
        const iconOnly =
          Boolean(item.icon) && item.label == null && item.count === undefined;
        return (
          <BaseRadio.Root
            value={item.value}
            nativeButton
            render={<button type="button" />}
            key={String(item.value)}
            {...(item.ariaLabel ? { "aria-label": item.ariaLabel } : {})}
            disabled={item.disabled}
            title={item.title}
            aria-description={item.description}
            className={cn(
              "inline-flex h-full items-center justify-center gap-2xs whitespace-nowrap font-medium",
              appearance === "joined"
                ? "rounded-none first:rounded-s-md last:rounded-e-md"
                : "rounded-md",
              fill && !iconOnly && "flex-1",
              interactive,
              variant === "preference"
                ? `min-w-0 px-xs ${controlContent.sm}`
                : BY_SIZE[size].item,
              iconOnly && "aspect-square w-auto min-w-0 flex-none p-0",
              selectedClasses(active, appearance),
            )}
          >
            {item.icon ? (
              <Icon
                name={item.icon}
                size={segmentIconSize(variant, size)}
                weight={active ? "bold" : "regular"}
                aria-hidden="true"
              />
            ) : null}
            {item.label}
            {item.count !== undefined ? (
              <span
                className={cn(
                  "rounded-full px-2xs text-label-small tabular-nums",
                  // Badge keeps the selected foreground contrast without a second accent fill.
                  selectedClasses(active, appearance, true),
                )}
              >
                {item.count}
              </span>
            ) : null}
          </BaseRadio.Root>
        );
      })}
    </BaseRadioGroup>
  );
}

export { SegmentedControl };
