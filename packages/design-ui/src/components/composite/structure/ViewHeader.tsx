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

export function HeaderContent({
  icon,
  children,
  description,
  action,
  alignIconToTitle = true,
  leadClassName,
}: Readonly<{
  icon?: React.ReactNode;
  children: React.ReactNode;
  description?: React.ReactNode;
  action?: React.ReactNode;
  alignIconToTitle?: boolean;
  leadClassName?: string;
}>) {
  const hasDescription = Boolean(description);
  return (
    <div
      data-slot="header-layout"
      className={cn(
        "grid min-w-0 grid-cols-[minmax(0,1fr)] gap-x-md gap-y-2xs",
        action && "@min-[24rem]:grid-cols-[minmax(0,1fr)_fit-content(45%)]",
      )}
    >
      <div
        data-slot="header-content"
        className={cn(
          "col-start-1 row-start-1 grid min-w-0 items-center",
          leadClassName,
          icon ? "grid-cols-[auto_minmax(0,1fr)]" : "grid-cols-[minmax(0,1fr)]",
          hasDescription && "row-span-2 grid-rows-subgrid gap-y-2xs",
        )}
      >
        {icon ? (
          <span
            className={cn(
              "col-start-1 row-start-1 flex shrink-0 text-primary-text",
              hasDescription && !alignIconToTitle && "row-span-2",
            )}
            aria-hidden="true"
          >
            {icon}
          </span>
        ) : null}
        <div
          data-slot="header-copy"
          className={cn(
            "row-start-1 min-w-0",
            icon ? "col-start-2" : "col-start-1",
            hasDescription && "row-span-2 grid grid-rows-subgrid items-center",
          )}
        >
          {children}
          {description}
        </div>
      </div>
      {action ? (
        <div
          data-slot="header-actions"
          className={cn(
            "col-start-1 mt-2xs flex min-w-0 max-w-full flex-wrap items-center justify-end gap-sm self-center justify-self-end",
            hasDescription ? "row-start-3" : "row-start-2",
            "@min-[24rem]:col-start-2 @min-[24rem]:row-start-1 @min-[24rem]:mt-0",
          )}
        >
          {action}
        </div>
      ) : null}
    </div>
  );
}

export interface PageHeaderProps extends Omit<
  React.HTMLAttributes<HTMLElement>,
  "title"
> {
  /** Command recipe compacts spacing and metadata; h1 keeps the page-heading scale. */
  readonly layout?: "default" | "command";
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
      iconSize,
      layout = "default",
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
        data-slot="view-header"
        className={cn(
          action && "@container",
          layout === "command" ? "pb-md" : "pb-lg",
          divider && ["border-b pt-xs", hairline.field],
          className,
        )}
        {...props}
      >
        <HeaderContent
          leadClassName="gap-md"
          icon={
            icon ? (
              <Icon
                name={icon}
                size={iconSize ?? "xl"}
                fallback={iconFallback}
              />
            ) : null
          }
          description={
            description ? (
              <p
                className={cn(
                  layout === "command" ? "text-body-small" : "text-body",
                  "text-muted-foreground",
                )}
              >
                {description}
              </p>
            ) : null
          }
          action={action}
        >
          <div className="flex flex-wrap items-center gap-sm">
            <h1 className="min-w-0 wrap-anywhere font-sans text-heading-xl text-foreground">
              {title}
            </h1>
            {secondary}
          </div>
        </HeaderContent>
      </section>
    );
  },
);

ViewHeader.displayName = "ViewHeader";

export { ViewHeader };
