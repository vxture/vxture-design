/**
 * ScrollArea.tsx - 自绘滚动条的滚动区。
 * @package @vxture/design-ui
 *
 * @copyright Vxture Team
 * @layer Presentation
 * @category Components - Display
 *
 * 结构照 shadcn 官方 ScrollArea，取值换成 T2 语义类。原生滚动条在各平台宽窄
 * 不一且不跟随主题，列表 / 面板里需要一条安静的滚动条时用它。
 *
 * 一处刻意省略：上游 Viewport 挂 `rounded-[inherit]`——任意值语法在本仓被禁，
 * 圆角裁切交给调用方在 Root 上配 `overflow-hidden` + 圆角档解决（Root 已带
 * overflow-hidden，语义上就是裁切容器）。
 */

import * as React from "react";
import { ScrollArea as ScrollAreaPrimitive } from "@base-ui/react/scroll-area";
import type { DSBaseProps } from "../../../utils/base-ui";
import { cn } from "../../../utils/cn";

export interface ScrollAreaProps extends DSBaseProps<
  React.ComponentPropsWithoutRef<typeof ScrollAreaPrimitive.Root>
> {
  /** Hint mode indicates position without exposing a draggable scrollbar. */
  scrollbarAppearance?: "default" | "hint";
  /** Access to the scrolling element. The forwarded component ref stays on the root. */
  viewportRef?: React.Ref<HTMLDivElement>;
  viewportProps?: React.ComponentPropsWithoutRef<
    typeof ScrollAreaPrimitive.Viewport
  >;
}

export interface ScrollBarProps extends DSBaseProps<
  React.ComponentPropsWithoutRef<typeof ScrollAreaPrimitive.Scrollbar>
> {
  appearance?: "default" | "hint";
}

const ScrollArea = React.forwardRef<HTMLDivElement, ScrollAreaProps>(
  function ScrollArea(
    {
      className,
      children,
      scrollbarAppearance = "default",
      viewportRef,
      viewportProps,
      ...props
    },
    ref,
  ) {
    return (
      <ScrollAreaPrimitive.Root
        ref={ref}
        className={cn("relative overflow-hidden", className)}
        {...props}
      >
        <ScrollAreaPrimitive.Viewport
          {...viewportProps}
          ref={viewportRef}
          className={cn("size-full", viewportProps?.className)}
        >
          {children}
        </ScrollAreaPrimitive.Viewport>
        <ScrollBar appearance={scrollbarAppearance} />
        <ScrollAreaPrimitive.Corner />
      </ScrollAreaPrimitive.Root>
    );
  },
);

const ScrollBar = React.forwardRef<HTMLDivElement, ScrollBarProps>(
  function ScrollBar(
    { className, orientation = "vertical", appearance = "default", ...props },
    ref,
  ) {
    return (
      <ScrollAreaPrimitive.Scrollbar
        ref={ref}
        orientation={orientation}
        className={cn(
          "flex touch-none select-none p-px transition-colors",
          // 轨道宽取 sm 档（默认密度 10px），与上游 w-2.5 同值但跟随密度轴。
          orientation === "vertical" &&
            "h-full w-sm border-l border-l-transparent",
          orientation === "horizontal" &&
            "h-sm flex-col border-t border-t-transparent",
          appearance === "hint" && "pointer-events-none border-0 p-0",
          appearance === "hint" &&
            (orientation === "vertical" ? "w-2xs" : "h-2xs"),
          className,
        )}
        {...props}
      >
        <ScrollAreaPrimitive.Thumb
          className={cn(
            "relative flex-1 rounded-full",
            appearance === "hint" ? "bg-foreground/15" : "bg-border",
          )}
        />
      </ScrollAreaPrimitive.Scrollbar>
    );
  },
);

ScrollArea.displayName = "ScrollArea";
ScrollBar.displayName = "ScrollBar";

export { ScrollArea, ScrollBar };
