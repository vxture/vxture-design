"use client";

import { Slider as SliderPrimitive } from "@base-ui/react/slider";
import type { DSBaseProps } from "../../../utils/base-ui";
import { cn } from "../../../utils/cn";
import { interactive } from "../../../styles/recipes";

export type SliderProps<Value extends number | readonly number[] = number[]> =
  DSBaseProps<SliderPrimitive.Root.Props<Value>>;

/** Base UI owns thumb geometry, range constraints, keyboard and form state. */
export function Slider<Value extends number | readonly number[] = number[]>({
  className,
  value,
  defaultValue,
  min = 0,
  max = 100,
  "aria-label": ariaLabel,
  "aria-labelledby": ariaLabelledBy,
  ...props
}: SliderProps<Value>) {
  const values = Array.isArray(value)
    ? value
    : Array.isArray(defaultValue)
      ? defaultValue
      : [min];
  return (
    <SliderPrimitive.Root
      value={value}
      defaultValue={defaultValue}
      min={min}
      max={max}
      className={cn(
        "w-full data-vertical:h-media-md data-vertical:w-auto",
        className,
      )}
      {...props}
    >
      <SliderPrimitive.Control className="relative flex w-full touch-none items-center select-none data-disabled:opacity-disabled data-vertical:h-full data-vertical:w-auto data-vertical:flex-col">
        <SliderPrimitive.Track className="relative h-2xs w-full grow overflow-hidden rounded-4xl bg-accent data-vertical:h-full data-vertical:w-2xs">
          <SliderPrimitive.Indicator className="bg-primary data-horizontal:h-full data-vertical:w-full" />
        </SliderPrimitive.Track>
        {values.map((_, index) => (
          <SliderPrimitive.Thumb
            key={index}
            index={index}
            aria-label={ariaLabel}
            aria-labelledby={ariaLabelledBy}
            className={cn(
              "block size-icon-sm shrink-0 rounded-full border border-primary bg-background shadow-raised",
              interactive,
            )}
          />
        ))}
      </SliderPrimitive.Control>
    </SliderPrimitive.Root>
  );
}
