/**
 * HoverCard.tsx - 悬停信息卡。
 * @package @vxture/design-ui
 *
 * @copyright Vxture Team
 * @layer Presentation
 * @category Components - Floating
 *
 * 结构照 shadcn 官方 HoverCard，取值换成 T2 语义类。与 Tooltip 的分工：
 * Tooltip 是一行辅助文字，本件是一块可以排版的预览面（用户卡、条目摘要）——
 * 只对指针设备生效，键盘 / 触屏拿不到 hover，关键信息不能只放这里。
 */

import * as React from "react";
import { PreviewCard as HoverCardPrimitive } from "@base-ui/react/preview-card";
import type { DSBaseProps } from "../../../utils/base-ui";
import { cn } from "../../../utils/cn";
import { overlayMotion, panel } from "../../../styles/recipes";

export interface HoverCardProps extends DSBaseProps<
  React.ComponentPropsWithoutRef<typeof HoverCardPrimitive.Root>
> {
  side?: HoverCardPrimitive.Positioner.Props["side"];
  sideOffset?: HoverCardPrimitive.Positioner.Props["sideOffset"];
  align?: HoverCardPrimitive.Positioner.Props["align"];
}

export interface HoverCardTriggerProps extends DSBaseProps<
  React.ComponentPropsWithoutRef<typeof HoverCardPrimitive.Trigger>
> {}

export interface HoverCardContentProps extends DSBaseProps<
  React.ComponentPropsWithoutRef<typeof HoverCardPrimitive.Popup>
> {
  side?: HoverCardPrimitive.Positioner.Props["side"];
  sideOffset?: HoverCardPrimitive.Positioner.Props["sideOffset"];
  align?: HoverCardPrimitive.Positioner.Props["align"];
}

const HoverCard = HoverCardPrimitive.Root;

const HoverCardTrigger = HoverCardPrimitive.Trigger;

const HoverCardContent = React.forwardRef<
  HTMLDivElement,
  HoverCardContentProps
>(function HoverCardContent(
  { className, side = "bottom", align = "center", sideOffset = 4, ...props },
  ref,
) {
  return (
    <HoverCardPrimitive.Portal>
      <HoverCardPrimitive.Positioner
        side={side}
        align={align}
        sideOffset={sideOffset}
        className="isolate z-popover"
      >
        <HoverCardPrimitive.Popup
          ref={ref}
          className={cn(
            // w-64 是这一枚浮层的默认宽度，属组件尺寸而非刻度——按 design-system/docs/01-usage.md §3，
            // 组件尺寸归组件自身，不进 T2。
            "z-popover w-64 p-lg outline-none",
            panel.base,
            panel.popover,
            overlayMotion,
            className,
          )}
          {...props}
        />
      </HoverCardPrimitive.Positioner>
    </HoverCardPrimitive.Portal>
  );
});

HoverCardContent.displayName = "HoverCardContent";

export { HoverCard, HoverCardTrigger, HoverCardContent };
