"use client";
import * as React from "react";
import { Combobox as Primitive } from "@base-ui/react/combobox";
import type { DSBaseProps } from "../../../utils/base-ui";
import { cn } from "../../../utils/cn";
import { Icon } from "../../../icons";
import { Button } from "../../base/form/Button";
import {
  InputGroup,
  InputGroupInput,
  InputGroupAddon,
  InputGroupButton,
} from "../../base/form/InputGroup";
import { overlayMotion, panel, menuItemContent } from "../../../styles/recipes";

export const Combobox = Primitive.Root;
export const ComboboxValue = Primitive.Value;
export const ComboboxCollection = Primitive.Collection;
export type ComboboxProps<
  Value,
  Multiple extends boolean | undefined = false,
> = Primitive.Root.Props<Value, Multiple>;
export type ComboboxItemProps = DSBaseProps<Primitive.Item.Props>;
export type ComboboxContentProps = DSBaseProps<Primitive.Popup.Props> &
  Pick<
    Primitive.Positioner.Props,
    "side" | "align" | "sideOffset" | "alignOffset" | "anchor"
  >;
export function ComboboxTrigger({
  className,
  children,
  ...props
}: DSBaseProps<Primitive.Trigger.Props>) {
  return (
    <Primitive.Trigger
      aria-label="Open options"
      data-slot="combobox-trigger"
      className={cn(
        "inline-flex items-center gap-xs text-body-default font-normal",
        className,
      )}
      {...props}
    >
      {children}
      <Icon name="chevron-down" size="sm" />
    </Primitive.Trigger>
  );
}
function ComboboxClear({
  className,
  ...props
}: DSBaseProps<Primitive.Clear.Props>) {
  return (
    <Primitive.Clear
      aria-label="Clear selection"
      data-slot="combobox-clear"
      render={<InputGroupButton variant="ghost" size="icon-xs" />}
      className={className}
      {...props}
    >
      <Icon name="x" size="sm" />
    </Primitive.Clear>
  );
}
export function ComboboxInput({
  className,
  children,
  disabled = false,
  showTrigger = true,
  showClear = false,
  ...props
}: DSBaseProps<Primitive.Input.Props> & {
  showTrigger?: boolean;
  showClear?: boolean;
}) {
  return (
    <Primitive.InputGroup
      render={<InputGroup className={cn("w-auto", className)} />}
    >
      <Primitive.Input
        disabled={disabled}
        render={<InputGroupInput />}
        {...props}
      />
      <InputGroupAddon align="inline-end">
        {showTrigger && (
          <InputGroupButton
            size="icon-xs"
            variant="ghost"
            render={<ComboboxTrigger />}
            disabled={disabled}
          />
        )}{" "}
        {showClear && <ComboboxClear disabled={disabled} />}
      </InputGroupAddon>
      {children}
    </Primitive.InputGroup>
  );
}
export function ComboboxContent({
  className,
  side = "bottom",
  sideOffset = 4,
  align = "start",
  alignOffset,
  anchor,
  ...props
}: ComboboxContentProps) {
  return (
    <Primitive.Portal>
      <Primitive.Positioner
        side={side}
        sideOffset={sideOffset}
        align={align}
        alignOffset={alignOffset}
        anchor={anchor}
        className="isolate z-popover"
      >
        <Primitive.Popup
          data-slot="combobox-content"
          className={cn(
            "w-max max-h-(--available-height) min-w-(--anchor-width) max-w-(--available-width) overflow-hidden p-2xs outline-none",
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
}
export function ComboboxList({
  className,
  ...props
}: DSBaseProps<Primitive.List.Props>) {
  return (
    <Primitive.List
      data-slot="combobox-list"
      className={cn(
        "max-h-media-3xl overflow-y-auto overscroll-contain",
        className,
      )}
      {...props}
    />
  );
}
export function ComboboxEmpty({
  className,
  ...props
}: DSBaseProps<Primitive.Empty.Props>) {
  return (
    <Primitive.Empty
      className={cn(
        "p-md empty:p-0 text-body-small text-muted-foreground",
        className,
      )}
      {...props}
    />
  );
}
export function ComboboxGroup(props: DSBaseProps<Primitive.Group.Props>) {
  return <Primitive.Group data-slot="combobox-group" {...props} />;
}
export function ComboboxLabel({
  className,
  ...props
}: DSBaseProps<Primitive.GroupLabel.Props>) {
  return (
    <Primitive.GroupLabel
      className={cn(
        "px-sm py-xs text-label-small text-muted-foreground",
        className,
      )}
      {...props}
    />
  );
}
export function ComboboxSeparator({
  className,
  ...props
}: DSBaseProps<Primitive.Separator.Props>) {
  return (
    <Primitive.Separator
      className={cn("my-2xs h-px bg-border", className)}
      {...props}
    />
  );
}
export function ComboboxItem({
  className,
  children,
  ...props
}: ComboboxItemProps) {
  return (
    <Primitive.Item
      data-slot="combobox-item"
      className={cn(
        menuItemContent,
        "flex items-center rounded-sm px-sm py-xs text-body-default font-normal outline-none data-highlighted:bg-accent data-disabled:opacity-disabled",
        className,
      )}
      {...props}
    >
      <span className="min-w-0 flex-1 wrap-anywhere">{children}</span>
      <Primitive.ItemIndicator>
        <Icon name="check" size="sm" />
      </Primitive.ItemIndicator>
    </Primitive.Item>
  );
}
export function ComboboxChips({
  className,
  ...props
}: DSBaseProps<Primitive.Chips.Props>) {
  return (
    <Primitive.Chips
      data-slot="combobox-chips"
      className={cn(
        "flex min-h-control-md flex-wrap items-center gap-xs rounded-md border border-input px-sm py-xs",
        className,
      )}
      {...props}
    />
  );
}
export function ComboboxChip({
  className,
  children,
  showRemove = true,
  ...props
}: DSBaseProps<Primitive.Chip.Props> & { showRemove?: boolean }) {
  return (
    <Primitive.Chip
      data-slot="combobox-chip"
      className={cn(
        "inline-flex items-center gap-2xs rounded-sm bg-muted ps-xs text-label-small",
        className,
      )}
      {...props}
    >
      {children}
      {showRemove && (
        <Primitive.ChipRemove
          aria-label="Remove"
          render={<Button variant="ghost" size="icon-xs" />}
        >
          <Icon name="x" size="xs" />
        </Primitive.ChipRemove>
      )}
    </Primitive.Chip>
  );
}
export function ComboboxChipsInput({
  className,
  ...props
}: DSBaseProps<Primitive.Input.Props>) {
  return (
    <Primitive.Input
      data-slot="combobox-chip-input"
      className={cn(
        "min-w-media-lg flex-1 bg-transparent text-body-default outline-none",
        className,
      )}
      {...props}
    />
  );
}
export function useComboboxAnchor() {
  return React.useRef<HTMLDivElement | null>(null);
}
