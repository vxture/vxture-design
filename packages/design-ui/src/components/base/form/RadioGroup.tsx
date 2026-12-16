/**
 * RadioGroup.tsx - 单选组。
 * @package @vxture/design-ui
 *
 * @copyright Vxture Team
 * @layer Presentation
 * @category Components - Form
 *
 * 结构照 shadcn 官方 RadioGroup，取值换成 T2 语义类。外圈尺寸取图标刻度
 * （同 Checkbox 的判断）：定尺图形控件不跟密度缩小，密度收紧体现在周围留白。
 *
 * 指示点不走图标：本仓图标字典没有 circle，而一个纯色圆点本来就不需要字体级
 * 图标来画——一个 `rounded-full` 的 span 语义更直白，也少一次字典扩容。
 */

import * as React from "react";
import { RadioGroup as RadioGroupPrimitive } from "@base-ui/react/radio-group";
import { Radio as RadioPrimitive } from "@base-ui/react/radio";
import type { DSBaseProps } from "../../../utils/base-ui";
import { cn } from "../../../utils/cn";
import { interactive, invalid } from "../../../styles/recipes";

export interface RadioGroupProps extends DSBaseProps<
  React.ComponentPropsWithoutRef<typeof RadioGroupPrimitive>
> {}

export interface RadioGroupItemProps extends DSBaseProps<
  React.ComponentPropsWithoutRef<typeof RadioPrimitive.Root>
> {}

const RadioGroup = React.forwardRef<HTMLDivElement, RadioGroupProps>(
  function RadioGroup({ className, ...props }, ref) {
    return (
      <RadioGroupPrimitive
        ref={ref}
        className={cn("grid gap-sm", className)}
        {...props}
      />
    );
  },
);

const RadioGroupItem = React.forwardRef<HTMLElement, RadioGroupItemProps>(
  function RadioGroupItem({ className, children, ...props }, ref) {
    return (
      <RadioPrimitive.Root
        data-slot="radio"
        ref={ref}
        className={cn(
          "peer relative aspect-square size-icon-sm shrink-0",
          "rounded-full border border-control-border bg-transparent text-primary shadow-raised dark:bg-input/30",
          // Stable hit extension, independent of density; no adjacent-row overlap.
          "after:absolute after:-inset-1",
          interactive,
          invalid,
          "disabled:cursor-not-allowed",
          // Base UI exposes selection through data-checked.
          "data-checked:border-primary",
          className,
        )}
        {...props}
      >
        {children ?? (
          <RadioPrimitive.Indicator className="relative flex size-full items-center justify-center">
            <span className="size-2 rounded-full bg-primary" />
          </RadioPrimitive.Indicator>
        )}
      </RadioPrimitive.Root>
    );
  },
);

RadioGroup.displayName = "RadioGroup";
RadioGroupItem.displayName = "RadioGroupItem";

export { RadioGroup, RadioGroupItem };
