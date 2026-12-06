/**
 * ViewHeader - Page heading, description and actions composed with DS layout tokens.
 * h1 uses heading-xl; SectionHeader completes h2/lg, h3/default and h4/sm.
 * Ordinary headings use the same sans font family as Title and Body.
 * @package @vxture/design-ui
 * @layer Presentation
 * @category Components - Pattern
 */

import * as React from "react";
import { Icon } from "../../../icons";
import type { IconName, IconSize } from "../../../icons";
import { hairline } from "../../../styles/recipes";
import { cn } from "../../../utils/cn";

export interface PageHeaderProps extends Omit<
  React.HTMLAttributes<HTMLElement>,
  "title"
> {
  readonly icon?: IconName;
  readonly iconFallback?: IconName;
  readonly iconSize?: IconSize | number;
  readonly title: React.ReactNode;
  readonly description?: React.ReactNode;
  /** 右侧动作区，通常是一到两个 Button。 */
  readonly action?: React.ReactNode;
  /** 标题行内的附加物，通常是 StatusBadge。 */
  readonly secondary?: React.ReactNode;
  /** 虚线下边框，缺省开；`false` 关掉。 */
  readonly divider?: boolean;
}

const ViewHeader = React.forwardRef<HTMLElement, PageHeaderProps>(
  function ViewHeader(
    {
      className,
      icon,
      iconFallback = "placeholder",
      iconSize = "2xl",
      title,
      description,
      action,
      secondary,
      divider = true,
      ...props
    },
    ref,
  ) {
    return (
      <section
        ref={ref}
        className={cn(
          "grid items-start gap-x-md gap-y-md pb-lg",
          icon
            ? "grid-cols-[auto_minmax(0,1fr)] sm:grid-cols-[auto_minmax(0,1fr)_auto]"
            : "grid-cols-1 sm:grid-cols-[minmax(0,1fr)_auto]",
          divider && ["border-b", hairline.field],
          className,
        )}
        {...props}
      >
        {icon ? (
          <span
            className="mt-2xs shrink-0 text-primary-text"
            aria-hidden="true"
          >
            <Icon name={icon} size={iconSize} fallback={iconFallback} />
          </span>
        ) : null}
        <div className="flex min-w-0 flex-col gap-sm">
          <div className="flex flex-wrap items-center gap-sm">
            {/* Ordinary headings share the sans family with Title and Body. */}
            <h1 className="min-w-0 wrap-anywhere font-sans text-heading-xl text-foreground">
              {title}
            </h1>
            {secondary}
          </div>
          {description ? (
            <p className="text-body text-muted-foreground">{description}</p>
          ) : null}
        </div>
        {action ? (
          <div
            className={cn(
              "flex flex-wrap items-center justify-end gap-sm sm:row-start-1",
              description ? "self-end" : "self-center",
              icon
                ? "col-start-2 sm:col-start-3"
                : "col-start-1 sm:col-start-2",
            )}
          >
            {action}
          </div>
        ) : null}
      </section>
    );
  },
);

ViewHeader.displayName = "ViewHeader";

export { ViewHeader };
