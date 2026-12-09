"use client";
import * as React from "react";
import { ContextMenu as Primitive } from "@base-ui/react/context-menu";
import type { DSBaseProps } from "../../../utils/base-ui";
import { cn } from "../../../utils/cn";
import { overlayMotion, panel } from "../../../styles/recipes";
import { overlayMinWidthClass, type OverlayWidth } from "../../overlayWidth";
export {
  DropdownMenuItem as ContextMenuItem,
  DropdownMenuCheckboxItem as ContextMenuCheckboxItem,
  DropdownMenuRadioItem as ContextMenuRadioItem,
  DropdownMenuLabel as ContextMenuLabel,
  DropdownMenuSeparator as ContextMenuSeparator,
  DropdownMenuGroup as ContextMenuGroup,
  DropdownMenuPortal as ContextMenuPortal,
  DropdownMenuSub as ContextMenuSub,
  DropdownMenuSubContent as ContextMenuSubContent,
  DropdownMenuSubTrigger as ContextMenuSubTrigger,
  DropdownMenuRadioGroup as ContextMenuRadioGroup,
  DropdownMenuShortcut as ContextMenuShortcut,
} from "./DropdownMenu";
export type {
  DropdownMenuItemProps as ContextMenuItemProps,
  DropdownMenuCheckboxItemProps as ContextMenuCheckboxItemProps,
  DropdownMenuRadioItemProps as ContextMenuRadioItemProps,
  DropdownMenuLabelProps as ContextMenuLabelProps,
  DropdownMenuSeparatorProps as ContextMenuSeparatorProps,
  DropdownMenuGroupProps as ContextMenuGroupProps,
  DropdownMenuPortalProps as ContextMenuPortalProps,
  DropdownMenuSubProps as ContextMenuSubProps,
  DropdownMenuSubContentProps as ContextMenuSubContentProps,
  DropdownMenuSubTriggerProps as ContextMenuSubTriggerProps,
  DropdownMenuRadioGroupProps as ContextMenuRadioGroupProps,
} from "./DropdownMenu";
export type ContextMenuProps = Primitive.Root.Props;
export type ContextMenuTriggerProps = DSBaseProps<Primitive.Trigger.Props>;
export type ContextMenuContentProps = DSBaseProps<Primitive.Popup.Props> &
  Pick<
    Primitive.Positioner.Props,
    "align" | "alignOffset" | "side" | "sideOffset"
  > & { width?: OverlayWidth };
export const ContextMenu = Primitive.Root;
export const ContextMenuTrigger = Primitive.Trigger;
export const ContextMenuContent = React.forwardRef<
  HTMLDivElement,
  ContextMenuContentProps
>(function ContextMenuContent(
  {
    children,
    className,
    width = "xs",
    align = "start",
    alignOffset,
    side = "bottom",
    sideOffset = 4,
    ...props
  },
  ref,
) {
  return (
    <Primitive.Portal>
      <Primitive.Positioner
        align={align}
        alignOffset={alignOffset}
        side={side}
        sideOffset={sideOffset}
        className="isolate z-dropdown"
      >
        <Primitive.Popup
          ref={ref}
          data-slot="context-menu-content"
          className={cn(
            overlayMinWidthClass[width],
            "z-dropdown w-max max-w-(--available-width) max-h-(--available-height) overflow-x-hidden overflow-y-auto p-2xs outline-none",
            panel.base,
            panel.popover,
            overlayMotion,
            className,
          )}
          {...props}
        >
          <Primitive.Group>{children}</Primitive.Group>
        </Primitive.Popup>
      </Primitive.Positioner>
    </Primitive.Portal>
  );
});
