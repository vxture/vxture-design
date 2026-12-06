/**
 * dropdown-menu.tsx - DropdownMenu 组件
 * @package @vxture/design-ui
 *
 * @copyright Vxture Team
 * @layer Presentation
 * @category Components - Navigation
 */

import * as React from "react";
import { Menu as DropdownMenuPrimitive } from "@base-ui/react/menu";
import type { DSBaseProps } from "../../../utils/base-ui";
import { cn } from "../../../utils/cn";
import {
  menuItemContent,
  menuItemInset,
  overlayMotion,
  panel,
} from "../../../styles/recipes";
import { Icon } from "../../../icons";
import { overlayMinWidthClass, type OverlayWidth } from "../../overlayWidth";

export interface DropdownMenuProps extends DSBaseProps<
  React.ComponentPropsWithoutRef<typeof DropdownMenuPrimitive.Root>
> {}

export interface DropdownMenuTriggerProps extends DSBaseProps<
  React.ComponentPropsWithoutRef<typeof DropdownMenuPrimitive.Trigger>
> {}

export interface DropdownMenuContentProps extends DSBaseProps<
  React.ComponentPropsWithoutRef<typeof DropdownMenuPrimitive.Popup>
> {
  /**
   * 菜单面板的**最小**宽度挡位。菜单项文字长度不可预知，故是下限不是定宽。
   */
  readonly width?: OverlayWidth;
  readonly side?: DropdownMenuPrimitive.Positioner.Props["side"];
  readonly sideOffset?: DropdownMenuPrimitive.Positioner.Props["sideOffset"];
  readonly align?: DropdownMenuPrimitive.Positioner.Props["align"];
  readonly alignOffset?: DropdownMenuPrimitive.Positioner.Props["alignOffset"];
}

export interface DropdownMenuItemProps extends DSBaseProps<
  React.ComponentPropsWithoutRef<typeof DropdownMenuPrimitive.Item>
> {
  readonly inset?: boolean;
}

export interface DropdownMenuCheckboxItemProps extends DSBaseProps<
  React.ComponentPropsWithoutRef<typeof DropdownMenuPrimitive.CheckboxItem>
> {}

export interface DropdownMenuRadioItemProps extends DSBaseProps<
  React.ComponentPropsWithoutRef<typeof DropdownMenuPrimitive.RadioItem>
> {}

export interface DropdownMenuLabelProps extends DSBaseProps<
  React.ComponentPropsWithoutRef<typeof DropdownMenuPrimitive.GroupLabel>
> {
  readonly inset?: boolean;
}

export interface DropdownMenuSeparatorProps extends DSBaseProps<
  React.ComponentPropsWithoutRef<typeof DropdownMenuPrimitive.Separator>
> {}

export interface DropdownMenuGroupProps extends DSBaseProps<
  React.ComponentPropsWithoutRef<typeof DropdownMenuPrimitive.Group>
> {}

export interface DropdownMenuPortalProps extends DSBaseProps<
  React.ComponentPropsWithoutRef<typeof DropdownMenuPrimitive.Portal>
> {}

export interface DropdownMenuSubProps extends DSBaseProps<
  React.ComponentPropsWithoutRef<typeof DropdownMenuPrimitive.SubmenuRoot>
> {}

export interface DropdownMenuSubTriggerProps extends DSBaseProps<
  React.ComponentPropsWithoutRef<typeof DropdownMenuPrimitive.SubmenuTrigger>
> {
  readonly inset?: boolean;
}

export interface DropdownMenuSubContentProps extends DSBaseProps<
  React.ComponentPropsWithoutRef<typeof DropdownMenuPrimitive.Popup>
> {
  /**
   * 菜单面板的**最小**宽度挡位。菜单项文字长度不可预知，故是下限不是定宽。
   */
  readonly width?: OverlayWidth;
  readonly side?: DropdownMenuPrimitive.Positioner.Props["side"];
  readonly sideOffset?: DropdownMenuPrimitive.Positioner.Props["sideOffset"];
  readonly align?: DropdownMenuPrimitive.Positioner.Props["align"];
  readonly alignOffset?: DropdownMenuPrimitive.Positioner.Props["alignOffset"];
}

export interface DropdownMenuRadioGroupProps extends DSBaseProps<
  React.ComponentPropsWithoutRef<typeof DropdownMenuPrimitive.RadioGroup>
> {}

const DropdownMenu = DropdownMenuPrimitive.Root;

const DropdownMenuTrigger = DropdownMenuPrimitive.Trigger;

const DropdownMenuGroup = DropdownMenuPrimitive.Group;

const DropdownMenuPortal = DropdownMenuPrimitive.Portal;

const DropdownMenuSub = DropdownMenuPrimitive.SubmenuRoot;

const DropdownMenuRadioGroup = DropdownMenuPrimitive.RadioGroup;

const DropdownMenuSubTrigger = React.forwardRef<
  HTMLDivElement,
  DropdownMenuSubTriggerProps
>(function DropdownMenuSubTrigger(
  { className, inset, style, children, ...props },
  ref,
) {
  return (
    <DropdownMenuPrimitive.SubmenuTrigger
      ref={ref}
      className={cn(
        menuItemContent,
        "flex cursor-default select-none items-center rounded-sm px-sm py-xs text-body-small outline-none data-highlighted:bg-accent focus:bg-accent data-open:bg-accent",
        className,
      )}
      {...props}
      style={inset ? { ...menuItemInset, ...style } : style}
    >
      {children}
      <Icon name="chevron-right" size={16} className="ml-auto" />
    </DropdownMenuPrimitive.SubmenuTrigger>
  );
});

const DropdownMenuContent = React.forwardRef<
  HTMLDivElement,
  DropdownMenuContentProps
>(function DropdownMenuContent(
  {
    children,
    className,
    side = "bottom",
    sideOffset = 4,
    align = "start",
    alignOffset,
    width = "xs",
    ...props
  },
  ref,
) {
  return (
    <DropdownMenuPrimitive.Portal>
      <DropdownMenuPrimitive.Positioner
        side={side}
        sideOffset={sideOffset}
        align={align}
        alignOffset={alignOffset}
        className="isolate z-dropdown"
      >
        <DropdownMenuPrimitive.Popup
          ref={ref}
          data-slot="dropdown-menu-content"
          className={cn(
            overlayMinWidthClass[width],
            "z-dropdown overflow-hidden p-2xs outline-none",
            panel.base,
            panel.popover,
            overlayMotion,
            className,
          )}
          {...props}
        >
          <DropdownMenuPrimitive.Group>{children}</DropdownMenuPrimitive.Group>
        </DropdownMenuPrimitive.Popup>
      </DropdownMenuPrimitive.Positioner>
    </DropdownMenuPrimitive.Portal>
  );
});
const DropdownMenuSubContent = React.forwardRef<
  HTMLDivElement,
  DropdownMenuSubContentProps
>(function DropdownMenuSubContent(props, ref) {
  return (
    <DropdownMenuContent side="right" align="start" {...props} ref={ref} />
  );
});

const DropdownMenuItem = React.forwardRef<
  HTMLDivElement,
  DropdownMenuItemProps & { inset?: boolean }
>(function DropdownMenuItem({ className, inset, style, ...props }, ref) {
  return (
    <DropdownMenuPrimitive.Item
      ref={ref}
      className={cn(
        menuItemContent,
        "relative flex cursor-default select-none items-center rounded-sm px-sm py-xs text-body-small outline-none transition-colors data-highlighted:bg-accent focus:bg-accent focus:text-foreground data-disabled:pointer-events-none data-disabled:opacity-disabled",
        className,
      )}
      {...props}
      style={inset ? { ...menuItemInset, ...style } : style}
    />
  );
});

const DropdownMenuCheckboxItem = React.forwardRef<
  HTMLDivElement,
  DropdownMenuCheckboxItemProps
>(function DropdownMenuCheckboxItem(
  { className, children, checked, ...props },
  ref,
) {
  return (
    <DropdownMenuPrimitive.CheckboxItem
      ref={ref}
      className={cn(
        menuItemContent,
        "relative flex cursor-default select-none items-center rounded-sm px-sm py-xs text-body-small outline-none transition-colors data-highlighted:bg-accent focus:bg-accent focus:text-foreground data-disabled:pointer-events-none data-disabled:opacity-disabled",
        className,
      )}
      {...(checked !== undefined ? { checked } : {})}
      {...props}
    >
      <span className="flex size-icon-sm shrink-0 items-center justify-center">
        <DropdownMenuPrimitive.CheckboxItemIndicator>
          <Icon name="check" size={16} />
        </DropdownMenuPrimitive.CheckboxItemIndicator>
      </span>
      {children}
    </DropdownMenuPrimitive.CheckboxItem>
  );
});

const DropdownMenuRadioItem = React.forwardRef<
  HTMLDivElement,
  DropdownMenuRadioItemProps
>(function DropdownMenuRadioItem({ className, children, ...props }, ref) {
  return (
    <DropdownMenuPrimitive.RadioItem
      ref={ref}
      className={cn(
        menuItemContent,
        "relative flex cursor-default select-none items-center rounded-sm px-sm py-xs text-body-small outline-none transition-colors data-highlighted:bg-accent focus:bg-accent focus:text-foreground data-disabled:pointer-events-none data-disabled:opacity-disabled",
        className,
      )}
      {...props}
    >
      <span className="flex size-icon-sm shrink-0 items-center justify-center">
        <DropdownMenuPrimitive.RadioItemIndicator>
          <Icon name="check" size={16} />
        </DropdownMenuPrimitive.RadioItemIndicator>
      </span>
      {children}
    </DropdownMenuPrimitive.RadioItem>
  );
});

const DropdownMenuLabel = React.forwardRef<
  HTMLDivElement,
  DropdownMenuLabelProps & { inset?: boolean }
>(function DropdownMenuLabel({ className, inset, style, ...props }, ref) {
  return (
    <DropdownMenuPrimitive.GroupLabel
      ref={ref}
      className={cn("px-sm py-xs text-label-lg font-semibold", className)}
      {...props}
      style={inset ? { ...menuItemInset, ...style } : style}
    />
  );
});

const DropdownMenuSeparator = React.forwardRef<
  HTMLDivElement,
  DropdownMenuSeparatorProps
>(function DropdownMenuSeparator({ className, ...props }, ref) {
  return (
    <DropdownMenuPrimitive.Separator
      ref={ref}
      className={cn("-mx-2xs my-2xs h-px bg-border", className)}
      {...props}
    />
  );
});

const DropdownMenuShortcut = ({
  className,
  ...props
}: React.HTMLAttributes<HTMLSpanElement>) => {
  return (
    <span
      className={cn(
        "ml-auto text-body-small tracking-widest opacity-subtle",
        className,
      )}
      {...props}
    />
  );
};
DropdownMenuShortcut.displayName = "DropdownMenuShortcut";

DropdownMenuSubTrigger.displayName = "DropdownMenuSubTrigger";
DropdownMenuSubContent.displayName = "DropdownMenuSubContent";
DropdownMenuContent.displayName = "DropdownMenuContent";
DropdownMenuItem.displayName = "DropdownMenuItem";
DropdownMenuCheckboxItem.displayName = "DropdownMenuCheckboxItem";
DropdownMenuRadioItem.displayName = "DropdownMenuRadioItem";
DropdownMenuLabel.displayName = "DropdownMenuLabel";
DropdownMenuSeparator.displayName = "DropdownMenuSeparator";

export {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuCheckboxItem,
  DropdownMenuRadioItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuGroup,
  DropdownMenuPortal,
  DropdownMenuSub,
  DropdownMenuSubContent,
  DropdownMenuSubTrigger,
  DropdownMenuRadioGroup,
  DropdownMenuShortcut,
};
