import * as React from "react";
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
}
/** Compatibility data recipe over the public shadcn Empty composition. */
export const EmptyState = React.forwardRef<HTMLDivElement, EmptyStateProps>(
  function EmptyState({ icon, title, description, action, ...props }, ref) {
    return (
      <Empty {...props} ref={ref}>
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
