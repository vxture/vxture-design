/**
 * Checkbox.tsx - 复选框。
 * @package @vxture/design-ui
 *
 * @copyright Vxture Team
 * @layer Presentation
 * @category Components - Form
 *
 * 结构照 shadcn 官方 Checkbox，只把取值换成 DS 的 T2 语义类。不加 shadcn 没有
 * 的变体：尺寸由调用方经 className 覆写，与上游一致。
 *
 * 一处必要的偏离：补上半选态。上游只认 checked，`checked="indeterminate"` 时框不填色、
 * 却照样画勾，看上去像个坏掉的选中态。半选画短横、同样填色——`DataTable` 的表头
 * 复选框要的就是它。
 */

import * as React from "react";
import { Checkbox as CheckboxPrimitive } from "@base-ui/react/checkbox";
import type { DSBaseProps } from "../../../utils/base-ui";
import { cn } from "../../../utils/cn";
import { Icon } from "../../../icons";
import { interactive, invalid } from "../../../styles/recipes";

export interface CheckboxProps extends DSBaseProps<
  React.ComponentPropsWithoutRef<typeof CheckboxPrimitive.Root>
> {}

export const Checkbox = React.forwardRef<HTMLElement, CheckboxProps>(
  function Checkbox({ className, ...props }, ref) {
    return (
      <CheckboxPrimitive.Root
        data-slot="checkbox"
        ref={ref}
        className={cn(
          "peer group relative flex size-icon-sm shrink-0 items-center justify-center",
          "rounded-sm border border-control-border bg-transparent shadow-raised dark:bg-input/30",
          // Stable 24px minimum target; surrounding Field labels remain clickable.
          "after:absolute after:-inset-1",
          interactive,
          invalid,
          "disabled:cursor-not-allowed",
          // Base UI checked and indeterminate states have separate attributes.
          "data-checked:border-primary data-checked:bg-primary data-checked:text-primary-foreground",
          "data-indeterminate:border-primary data-indeterminate:bg-primary data-indeterminate:text-primary-foreground",
          className,
        )}
        {...props}
      >
        <CheckboxPrimitive.Indicator
          className={cn("flex items-center justify-center text-current")}
        >
          {/* 12（icon-xs）：方框 16px 含边框内容区只有 14px，16px 的字形
              会溢出圆角糊成一团——图标必须比容器小一档。 */}
          <Icon
            name="check"
            size={12}
            className="group-data-indeterminate:hidden"
          />
          <Icon
            name="minus"
            size={12}
            className="hidden group-data-indeterminate:block"
          />
        </CheckboxPrimitive.Indicator>
      </CheckboxPrimitive.Root>
    );
  },
);

Checkbox.displayName = "Checkbox";
