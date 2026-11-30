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
import { cn } from "../../../utils/cn";
import {
  controlContent,
  controlIconSize,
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
}

export interface SegmentedControlProps<TValue extends string | number> {
  readonly items: readonly SegmentedControlItem<TValue>[];
  readonly value: TValue;
  readonly onChange: (value: TValue) => void;
  readonly size?: SegmentedControlSize;
  /** Shell preference recipe: stable 32px controls with inset selection and compact labels. */
  readonly variant?: "default" | "preference";
  /**
   * 撑满可用宽度，各分段等宽。默认 false（宽度随内容），适合工具条里跟别的
   * 控件并排；表单里独占一行时置 true，否则控件缩在左边、右侧留一大片空白，
   * 与同栏的输入框/下拉右边缘对不齐。
   */
  readonly fill?: boolean;
  readonly ariaLabel?: string;
  readonly className?: string;
}

function SegmentedControl<TValue extends string | number>({
  items,
  value,
  onChange,
  size = "default",
  variant = "default",
  fill = false,
  ariaLabel,
  className,
}: SegmentedControlProps<TValue>) {
  const itemRefs = React.useRef<Array<HTMLButtonElement | null>>([]);
  const firstEnabledIndex = items.findIndex((item) => !item.disabled);
  const selectedEnabledIndex = items.findIndex(
    (item) => !item.disabled && item.value === value,
  );
  const rovingIndex =
    selectedEnabledIndex >= 0 ? selectedEnabledIndex : firstEnabledIndex;

  const moveWithKeyboard = (
    event: React.KeyboardEvent<HTMLButtonElement>,
    currentIndex: number,
  ) => {
    const key = event.key;
    const isForward = key === "ArrowRight" || key === "ArrowDown";
    const isBackward = key === "ArrowLeft" || key === "ArrowUp";
    if (!isForward && !isBackward && key !== "Home" && key !== "End") return;

    const enabled = items
      .map((item, index) => (item.disabled ? -1 : index))
      .filter((index) => index >= 0);
    if (enabled.length === 0) return;

    const currentPosition = Math.max(0, enabled.indexOf(currentIndex));
    const nextPosition =
      key === "Home"
        ? 0
        : key === "End"
          ? enabled.length - 1
          : (currentPosition + (isForward ? 1 : -1) + enabled.length) %
            enabled.length;
    const nextIndex = enabled[nextPosition];
    if (nextIndex === undefined) return;

    event.preventDefault();
    itemRefs.current[nextIndex]?.focus();
    onChange(items[nextIndex]!.value);
  };

  return (
    <div
      role="radiogroup"
      data-slot="segmented-control"
      data-size={size}
      data-variant={variant}
      {...(ariaLabel ? { "aria-label": ariaLabel } : {})}
      className={cn(
        // 形态是"槽 + 滑块"：外层是一条中性灰的**凹槽**（bg-muted + 一条淡
        // 描边），选中项是槽**内部**浮起的一枚滑块。因此外层要有内边距——
        // 滑块比槽矮一圈、四周留一线底色，才有"嵌在里面"的观感；分段直接顶
        // 满外框会退化成三个方格子拼接，看不出这是一个可切换的控件。
        //
        // 圆角走 lg 槽 + sm 滑块而非胶囊（2026-08-18 owner 判：向用户面板
        // 原型 vxh-seg 的方圆观感收敛，但全部走 token 不手搓）。同心圆角：
        // 滑块半径 = 槽半径 − 内边距（lg 8px − 2xs 4px = sm 4px），滑到两端
        // 时滑块的弧线与槽的弧线平行，不会戳角。
        //
        // 槽底走 surface-3（浅色档 neutral-50）而不是 muted（neutral-200）：
        // 槽只需要"这里是个凹处"的一点点暗示，muted 那一档在白卡片上已经是
        // 一块明确的灰色面，比它承载的滑块还抢眼。暗色档 surface-3 比 card
        // 亮一级，凹陷感在两个模式下都成立。
        "flex items-stretch overflow-hidden rounded-lg border border-control-border bg-surface-3",
        fill ? "w-full" : "inline-flex",
        variant === "preference"
          ? "h-icon-xl gap-(--border-width-thin) p-(--border-width-medium)"
          : BY_SIZE[size].root,
        className,
      )}
    >
      {items.map((item, index) => {
        const active = item.value === value;
        return (
          <button
            key={String(item.value)}
            type="button"
            role="radio"
            aria-checked={active}
            tabIndex={item.disabled ? -1 : index === rovingIndex ? 0 : -1}
            {...(item.ariaLabel ? { "aria-label": item.ariaLabel } : {})}
            disabled={item.disabled}
            onClick={() => onChange(item.value)}
            onKeyDown={(event) => moveWithKeyboard(event, index)}
            ref={(node) => {
              itemRefs.current[index] = node;
            }}
            className={cn(
              "inline-flex items-center justify-center gap-2xs rounded-sm",
              variant !== "preference" && "h-full",
              fill && "flex-1",
              interactive,
              variant === "preference"
                ? `min-w-0 px-xs ${controlContent.sm}`
                : BY_SIZE[size].item,
              // 选中态是"浮起的面片"而不是实心品牌块（vxh-seg 收敛）：卡面底
              // + 主色文字 + 一线投影表达"托起"，品牌色只用在文字这一小面积。
              variant === "preference" && active
                ? "bg-primary-muted font-medium text-primary-muted-foreground shadow-xs"
                : active
                  ? "bg-card font-semibold text-primary shadow-xs"
                  : "text-muted-foreground hover:bg-accent hover:text-foreground",
            )}
          >
            {item.icon ? (
              <Icon
                name={item.icon}
                size={variant === "preference" ? 12 : controlIconSize[size]}
                aria-hidden="true"
              />
            ) : null}
            {item.label}
            {item.count !== undefined ? (
              <span
                className={cn(
                  "rounded-full px-2xs text-label-small tabular-nums",
                  // 滑块底改浅色后，徽标不再需要反白——淡主色底 + 主色字。
                  active
                    ? "bg-primary/10 text-primary"
                    : "bg-surface-2 text-muted-foreground",
                )}
              >
                {item.count}
              </span>
            ) : null}
          </button>
        );
      })}
    </div>
  );
}

export { SegmentedControl };
