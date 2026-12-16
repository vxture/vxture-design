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

export const headerColumns = "flex flex-wrap items-end gap-x-md gap-y-md";

export function HeaderContent({
  icon,
  children,
  description,
  action,
  leadClassName,
  copyClassName,
}: Readonly<{
  icon?: React.ReactNode;
  children: React.ReactNode;
  description?: React.ReactNode;
  action?: React.ReactNode;
  leadClassName?: string;
  copyClassName?: string;
}>) {
  return (
    <>
      <div
        data-slot="header-content"
        className={cn(
          "flex min-w-0 flex-[1_1_16rem] items-start",
          leadClassName,
        )}
      >
        {icon}
        <div
          data-slot="header-copy"
          className={cn("flex min-w-0 flex-1 flex-col gap-2xs", copyClassName)}
        >
          {children}
          {description}
        </div>
      </div>
      {action ? (
        <div
          data-slot="header-actions"
          className="ml-auto flex min-w-0 max-w-full flex-wrap items-center justify-end gap-sm self-end"
        >
          {action}
        </div>
      ) : null}
    </>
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
          headerColumns,
          layout === "command" ? "pb-md" : "pb-lg",
          divider && ["border-b", hairline.field],
          className,
        )}
        {...props}
      >
        <HeaderContent
          leadClassName="gap-md"
          copyClassName={layout === "command" ? "gap-2xs" : "gap-sm"}
          icon={
            icon ? (
              <span
                className="mt-2xs shrink-0 text-primary-text"
                aria-hidden="true"
              >
                <Icon
                  name={icon}
                  size={iconSize ?? "2xl"}
                  fallback={iconFallback}
                />
              </span>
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
