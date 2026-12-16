import * as React from "react";
import { cn } from "../../../utils/cn";
import { Icon, type IconName } from "../../../icons";
import {
  Empty,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
  EmptyDescription,
  EmptyContent,
} from "./Empty";
export interface EmptyStateProps extends Omit<
  React.HTMLAttributes<HTMLDivElement>,
  "title"
> {
  icon?: IconName;
  title: React.ReactNode;
  description?: React.ReactNode;
  action?: React.ReactNode;
  /** Inline guidance keeps the icon beside a compact, left-aligned copy block. */
  variant?: "default" | "inline";
}
/** Compatibility data recipe over the public shadcn Empty composition. */
export const EmptyState = React.forwardRef<HTMLDivElement, EmptyStateProps>(
  function EmptyState(
    {
      icon,
      title,
      description,
      action,
      variant = "default",
      className,
      ...props
    },
    ref,
  ) {
    if (variant === "inline")
      return (
        <Empty
          {...props}
          ref={ref}
          data-variant="inline"
          className={cn(
            "w-fit max-w-full flex-row items-start justify-start gap-md rounded-none border-0 p-0 text-left",
            className,
          )}
        >
          {icon && (
            <EmptyMedia variant="icon" className="text-primary">
              <Icon name={icon} size="md" />
            </EmptyMedia>
          )}
          <EmptyHeader className="min-w-0 items-start gap-xs">
            <EmptyTitle>{title}</EmptyTitle>
            {description && (
              <EmptyDescription className="m-0 text-pretty">
                {description}
              </EmptyDescription>
            )}
            {action && (
              <EmptyContent className="items-start">{action}</EmptyContent>
            )}
          </EmptyHeader>
        </Empty>
      );
    return (
      <Empty {...props} ref={ref} className={className}>
        <EmptyHeader>
          {icon && (
            <EmptyMedia variant="icon">
              <Icon name={icon} size="lg" />
            </EmptyMedia>
          )}
          <EmptyTitle>{title}</EmptyTitle>
          {description && <EmptyDescription>{description}</EmptyDescription>}
        </EmptyHeader>
        {action && <EmptyContent>{action}</EmptyContent>}
      </Empty>
    );
  },
);
