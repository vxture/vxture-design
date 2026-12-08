"use client";
import * as React from "react";
import { Popover as Primitive } from "@base-ui/react/popover";
import type { DSBaseProps } from "../../../utils/base-ui";
import { cn } from "../../../utils/cn";
import { overlayMotion, panel } from "../../../styles/recipes";
import { overlayWidthClass, type OverlayWidth } from "../../overlayWidth";

export type PopoverProps = Primitive.Root.Props;
export type PopoverTriggerProps = DSBaseProps<Primitive.Trigger.Props>;
export type PopoverCloseProps = DSBaseProps<Primitive.Close.Props>;
export type PopoverContentProps = DSBaseProps<Primitive.Popup.Props> &
  Pick<
    Primitive.Positioner.Props,
    | "align"
    | "alignOffset"
    | "side"
    | "sideOffset"
    | "anchor"
    | "collisionBoundary"
    | "collisionPadding"
    | "sticky"
  > & { width?: OverlayWidth };
export const Popover = Primitive.Root;
export const PopoverTrigger = Primitive.Trigger;
export const PopoverClose = Primitive.Close;
export const PopoverContent = React.forwardRef<
  HTMLDivElement,
  PopoverContentProps
>(function PopoverContent(
  {
    className,
    align = "start",
    alignOffset,
    side = "bottom",
    sideOffset = 4,
    anchor,
    collisionBoundary,
    collisionPadding,
    sticky,
    width = "lg",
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
        anchor={anchor}
        collisionBoundary={collisionBoundary}
        collisionPadding={collisionPadding}
        sticky={sticky}
        className="isolate z-popover"
      >
        <Primitive.Popup
          ref={ref}
          data-slot="popover-content"
          className={cn(
            overlayWidthClass[width],
            "z-popover p-lg text-left text-body-default font-normal outline-none",
            panel.base,
            panel.popover,
            overlayMotion,
            className,
          )}
          {...props}
        />
      </Primitive.Positioner>
    </Primitive.Portal>
  );
});
