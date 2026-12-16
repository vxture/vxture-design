/**
 * Separator.tsx - 分隔线。
 * @package @vxture/design-ui
 *
 * @copyright Vxture Team
 * @layer Presentation
 * @category Components - Display
 */

import * as React from "react";
import { Separator as SeparatorPrimitive } from "@base-ui/react/separator";
import type { DSBaseProps } from "../../../utils/base-ui";
import { cn } from "../../../utils/cn";

export interface SeparatorProps extends DSBaseProps<
  React.ComponentPropsWithoutRef<typeof SeparatorPrimitive>
> {}

export const Separator = React.forwardRef<HTMLDivElement, SeparatorProps>(
  function Separator({ className, orientation = "horizontal", ...props }, ref) {
    return (
      <SeparatorPrimitive
        ref={ref}
        orientation={orientation}
        className={cn(
          "shrink-0 bg-border",
          // 1px 线用内置的 h-px / w-px：--border-width-* 只产出 border-* 工具类，
          // 落不到 height / width 上。
          orientation === "horizontal" ? "h-px w-full" : "h-full w-px",
          className,
        )}
        {...props}
      />
    );
  },
);

Separator.displayName = "Separator";
