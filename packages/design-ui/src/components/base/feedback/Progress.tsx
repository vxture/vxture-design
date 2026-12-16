"use client";

import { Progress as ProgressPrimitive } from "@base-ui/react/progress";
import type { DSBaseProps } from "../../../utils/base-ui";
import { cn } from "../../../utils/cn";

export type ProgressProps = DSBaseProps<ProgressPrimitive.Root.Props>;

/** Pass null for an indeterminate reading; Base UI owns value normalization. */
export function Progress({ className, ...props }: ProgressProps) {
  return (
    <ProgressPrimitive.Root
      className={cn(
        "relative h-xs w-full overflow-hidden rounded-4xl bg-accent",
        className,
      )}
      {...props}
    >
      <ProgressPrimitive.Track className="size-full">
        <ProgressPrimitive.Indicator
          data-slot="progress-indicator"
          className="h-full rounded-4xl bg-primary transition-all duration-base ease-standard"
        />
      </ProgressPrimitive.Track>
    </ProgressPrimitive.Root>
  );
}
