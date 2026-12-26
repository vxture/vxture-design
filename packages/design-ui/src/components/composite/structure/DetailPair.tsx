import * as React from "react";
import { Icon, type IconName } from "../../../icons";
import { textRoles } from "../../../styles/recipes";
import { cn } from "../../../utils/cn";

interface DetailPairProps extends React.HTMLAttributes<HTMLDivElement> {
  label: React.ReactNode;
  icon?: IconName | undefined;
  compact?: boolean;
  labelClassName?: string | undefined;
  valueClassName?: string | undefined;
}

/** Names, optional decorative icons, and values share the same description-list row. */
export const DetailPair = React.forwardRef<HTMLDivElement, DetailPairProps>(
  function DetailPair(
    {
      label,
      icon,
      compact = false,
      labelClassName,
      valueClassName,
      children,
      ...props
    },
    ref,
  ) {
    return (
      <div ref={ref} {...props}>
        <dt
          className={cn(
            "flex items-center",
            compact ? "gap-xs" : "gap-sm",
            textRoles.label,
            labelClassName,
          )}
        >
          {icon && (
            <Icon
              name={icon}
              size="sm"
              aria-hidden="true"
              className="shrink-0"
            />
          )}
          <span className={compact ? "min-w-0 break-words" : undefined}>
            {label}
          </span>
        </dt>
        <dd className={valueClassName}>{children}</dd>
      </div>
    );
  },
);
