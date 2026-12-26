"use client";
import type { ReactNode } from "react";
import {
  Combobox,
  ComboboxTrigger,
  ComboboxValue,
  ComboboxContent,
  ComboboxInput,
  ComboboxList,
  ComboboxEmpty,
  ComboboxItem,
} from "./Combobox";
import { Button } from "../../base/form/Button";
import { cn } from "../../../utils/cn";
import { controlValue, type ControlSize } from "../../../styles/recipes";

export interface SearchSelectItem {
  value: string;
  label: ReactNode;
  disabled?: boolean;
}
export interface SearchSelectProps {
  items: readonly SearchSelectItem[];
  value?: string;
  onValueChange?: (value: string) => void;
  placeholder?: string;
  searchPlaceholder?: string;
  emptyText?: ReactNode;
  disabled?: boolean;
  size?: ControlSize;
  className?: string;
  fill?: boolean;
}
/** @deprecated Prefer Combobox for new searchable selects. Existing inputs keep this data adapter. */
export function SearchSelect({
  items,
  value,
  onValueChange,
  placeholder = "Select…",
  searchPlaceholder = "Search…",
  emptyText = "No matches",
  disabled = false,
  size = "default",
  className,
  fill = false,
}: SearchSelectProps) {
  const selected = items.find((item) => item.value === value) ?? null;
  return (
    <Combobox
      items={items}
      value={selected}
      onValueChange={(item) => {
        if (item) onValueChange?.(item.value);
      }}
      disabled={disabled}
      itemToStringLabel={(item) =>
        typeof item.label === "string" ? item.label : item.value
      }
    >
      <ComboboxTrigger
        render={
          <Button
            variant="outline"
            size={size}
            className={cn(
              "min-w-0 justify-between",
              controlValue[size],
              fill ? "w-full" : "w-fit",
              className,
            )}
          />
        }
      >
        <ComboboxValue>{() => selected?.label ?? placeholder}</ComboboxValue>
      </ComboboxTrigger>
      <ComboboxContent>
        <ComboboxInput placeholder={searchPlaceholder} showTrigger={false} />
        <ComboboxEmpty>{emptyText}</ComboboxEmpty>
        <ComboboxList>
          {(item: SearchSelectItem) => (
            <ComboboxItem
              className={controlValue[size]}
              key={item.value}
              value={item}
              disabled={item.disabled}
            >
              {item.label}
            </ComboboxItem>
          )}
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
  );
}
