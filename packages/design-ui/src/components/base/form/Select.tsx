/**
 * select.tsx - Select 组件
 * @package @vxture/design-ui
 *
 * @copyright Vxture Team
 * @layer Presentation
 * @category Components - Form
 */

import * as React from "react";
import { Select as SelectPrimitive } from "@base-ui/react/select";
import type { DSBaseProps } from "../../../utils/base-ui";
import { cn } from "../../../utils/cn";
import { Icon } from "../../../icons";
import {
  controlIconSize,
  controlHeight,
  controlPadding,
  controlValue,
  type ControlSize,
  expandable,
  interactive,
  invalid,
} from "../../../styles/recipes";
import { overlayMinWidthClass, type OverlayWidth } from "../../overlayWidth";

export interface SelectProps extends DSBaseProps<
  React.ComponentPropsWithoutRef<typeof SelectPrimitive.Root>
> {}

export interface SelectValueProps extends DSBaseProps<
  React.ComponentPropsWithoutRef<typeof SelectPrimitive.Value>
> {}

export interface SelectTriggerProps extends DSBaseProps<
  React.ComponentPropsWithoutRef<typeof SelectPrimitive.Trigger>
> {
  readonly size?: ControlSize;
}

export interface SelectContentProps extends DSBaseProps<
  React.ComponentPropsWithoutRef<typeof SelectPrimitive.Popup>
> {
  /**
   * 下拉面板的**最小**宽度挡位。选项文字长度不可预知，故是下限不是定宽；
   * `position="popper"` 时还会被触发器宽度顶起来，取两者较大的。
   */
  readonly width?: OverlayWidth;
  side?: SelectPrimitive.Positioner.Props["side"];
  sideOffset?: SelectPrimitive.Positioner.Props["sideOffset"];
  align?: SelectPrimitive.Positioner.Props["align"];
  alignOffset?: SelectPrimitive.Positioner.Props["alignOffset"];
  alignItemWithTrigger?: boolean;
}

export interface SelectLabelProps extends DSBaseProps<
  React.ComponentPropsWithoutRef<typeof SelectPrimitive.GroupLabel>
> {}

export interface SelectItemProps extends DSBaseProps<
  React.ComponentPropsWithoutRef<typeof SelectPrimitive.Item>
> {}

export interface SelectSeparatorProps extends DSBaseProps<
  React.ComponentPropsWithoutRef<typeof SelectPrimitive.Separator>
> {}

export interface SelectGroupProps extends DSBaseProps<
  React.ComponentPropsWithoutRef<typeof SelectPrimitive.Group>
> {}

const Select = SelectPrimitive.Root;

const SelectValue = SelectPrimitive.Value;

const SelectTrigger = React.forwardRef<HTMLButtonElement, SelectTriggerProps>(
  function SelectTrigger(
    { className, children, size = "default", ...props },
    ref,
  ) {
    return (
      <SelectPrimitive.Trigger
        ref={ref}
        data-slot="select-trigger"
        data-size={size}
        className={cn(
          // 高度与 Input 对齐到 control-md：同一 size 的单行控件必须完全等高。
          "flex w-full min-w-0 items-center justify-between gap-xs",
          "rounded-md border border-control-border hover:not-disabled:not-focus-within:not-aria-invalid:border-stroke-emphasis",
          "bg-transparent shadow-raised dark:bg-input/30",
          controlHeight[size],
          controlPadding[size],
          controlValue[size],
          "data-placeholder:text-muted-foreground",
          interactive,
          invalid,
          expandable,
          "disabled:cursor-not-allowed",
          "[&>span]:min-w-0 [&>span]:line-clamp-1",
          className,
        )}
        {...props}
      >
        {children}
        <SelectPrimitive.Icon
          render={<Icon name="chevron-down" size={controlIconSize[size]} />}
        />
      </SelectPrimitive.Trigger>
    );
  },
);

const SelectContent = React.forwardRef<HTMLDivElement, SelectContentProps>(
  function SelectContent(
    {
      className,
      children,
      width = "xs",
      side = "bottom",
      sideOffset = 4,
      align = "start",
      alignOffset,
      alignItemWithTrigger = false,
      ...props
    },
    ref,
  ) {
    return (
      <SelectPrimitive.Portal>
        <SelectPrimitive.Positioner
          side={side}
          sideOffset={sideOffset}
          align={align}
          alignOffset={alignOffset}
          alignItemWithTrigger={alignItemWithTrigger}
          className="isolate z-dropdown"
        >
          <SelectPrimitive.Popup
            ref={ref}
            data-slot="select-content"
            className={cn(
              overlayMinWidthClass[width],
              "relative z-dropdown max-h-(--available-height) min-w-(--anchor-width) overflow-auto rounded-md border border-border bg-popover text-foreground shadow-overlay p-2xs",
              className,
            )}
            {...props}
          >
            <SelectPrimitive.List>{children}</SelectPrimitive.List>
          </SelectPrimitive.Popup>
        </SelectPrimitive.Positioner>
      </SelectPrimitive.Portal>
    );
  },
);

const SelectLabel = React.forwardRef<HTMLDivElement, SelectLabelProps>(
  function SelectLabel({ className, ...props }, ref) {
    return (
      <SelectPrimitive.GroupLabel
        ref={ref}
        className={cn(
          "py-xs pl-2xl pr-sm text-label-lg font-semibold",
          className,
        )}
        {...props}
      />
    );
  },
);

const SelectItem = React.forwardRef<HTMLDivElement, SelectItemProps>(
  function SelectItem({ className, children, ...props }, ref) {
    return (
      <SelectPrimitive.Item
        ref={ref}
        className={cn(
          "relative flex w-full cursor-default select-none items-center rounded-sm py-xs pl-2xl pr-sm text-body-default outline-none data-highlighted:bg-accent focus:bg-accent focus:text-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-disabled",
          className,
        )}
        {...props}
      >
        <span className="absolute left-sm flex size-icon-sm items-center justify-center">
          <SelectPrimitive.ItemIndicator>
            <Icon name="check" size={16} />
          </SelectPrimitive.ItemIndicator>
        </span>
        <SelectPrimitive.ItemText>{children}</SelectPrimitive.ItemText>
      </SelectPrimitive.Item>
    );
  },
);

const SelectSeparator = React.forwardRef<HTMLDivElement, SelectSeparatorProps>(
  function SelectSeparator({ className, ...props }, ref) {
    return (
      <SelectPrimitive.Separator
        ref={ref}
        className={cn("-mx-2xs my-2xs h-px bg-border", className)}
        {...props}
      />
    );
  },
);

const SelectGroup = SelectPrimitive.Group;

SelectTrigger.displayName = "SelectTrigger";
SelectContent.displayName = "SelectContent";
SelectLabel.displayName = "SelectLabel";
SelectItem.displayName = "SelectItem";
SelectSeparator.displayName = "SelectSeparator";

export {
  Select,
  SelectValue,
  SelectTrigger,
  SelectContent,
  SelectLabel,
  SelectItem,
  SelectSeparator,
  SelectGroup,
};
