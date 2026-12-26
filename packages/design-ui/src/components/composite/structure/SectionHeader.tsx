/**
 * SectionHeader - Reusable heading/title layout, without product data or navigation.
 * Heading roles: ViewHeader h1/xl; SectionHeader h2/lg, h3/default, h4/sm.
 * Local emphasis uses the explicit title family (sm/default/lg).
 * @package @vxture/design-ui
 * @layer Presentation
 * @category Components - Pattern
 */

import * as React from "react";
import { Icon } from "../../../icons";
import type { IconName, IconSize } from "../../../icons";
import { textRoles, hairline } from "../../../styles/recipes";
import { cn } from "../../../utils/cn";
import { HeaderContent } from "./ViewHeader";

/** Semantic h2/h3/h4; the page h1 belongs to ViewHeader. */
export type SectionHeaderLevel = 2 | 3 | 4;

interface SectionHeaderBaseProps extends Omit<
  React.HTMLAttributes<HTMLDivElement>,
  "title"
> {
  readonly title: React.ReactNode;
  /**
   * 标题行内、紧跟标题的挂件：口径说明的 `?`、跳去图表的小图标一类。
   *
   * 与 `action` 分工：`action` 靠右、是这个板块的动作；本槽贴着标题、是标题的
   * 一部分——admin 总览的四个面板头里，"详情"在右端而 `?` 紧贴标题，分属两处
   * （2026-08-05）。同 `TableTitleCell.titleSuffix` 的先例。
   */
  readonly titleSuffix?: React.ReactNode;
  /** Semantic level, default 2. Family and size can express local title emphasis explicitly. */
  readonly level?: SectionHeaderLevel;
  readonly description?: React.ReactNode;
  /** 板块级动作，通常是一个 ghost / outline 按钮。 */
  readonly action?: React.ReactNode;
  readonly icon?: IconName;
  readonly iconSize?: IconSize | number;
  readonly iconFallback?: IconName;
  /** The icon follows the title row by default. Use content for a mark spanning both rows. */
  readonly iconAlignment?: "title" | "content";
  /** 虚线下边框。缺省每一级都有；`false` 关掉。 */
  readonly divider?: boolean;
}

export type SectionHeaderProps = SectionHeaderBaseProps &
  (
    | {
        readonly family?: "heading";
        readonly size?: "sm" | "default" | "lg" | "xl";
      }
    | { readonly family: "title"; readonly size?: "sm" | "default" | "lg" }
  );

const HEADING_TYPES = {
  sm: "text-heading-sm",
  default: "text-heading-default",
  lg: "text-heading-lg",
  xl: "text-heading-xl",
} as const;
const TITLE_TYPES = {
  sm: "text-title-sm",
  default: textRoles.panelTitle,
  lg: "text-title-lg",
} as const;

const BY_LEVEL = {
  2: {
    tag: "h2",
    size: "lg",
    iconSize: "lg",
    lead: "gap-md",
    description: "text-body",
    rule: "pb-md",
  },
  3: {
    tag: "h3",
    size: "default",
    iconSize: "md",
    lead: "gap-sm",
    description: "text-body-small",
    rule: "pb-sm",
  },
  4: {
    tag: "h4",
    size: "sm",
    iconSize: "md",
    lead: "gap-sm",
    description: "text-body-small",
    rule: "pb-sm",
  },
} as const;

function SectionHeader(allProps: SectionHeaderProps) {
  const {
    className,
    title,
    titleSuffix,
    level = 2,
    family = "heading",
    size,
    description,
    action,
    icon,
    iconSize,
    iconFallback = "placeholder",
    iconAlignment = "title",
    divider,
    style,
    ...props
  } = allProps;
  const {
    tag: Tag,
    size: levelSize,
    iconSize: levelIconSize,
    lead,
    description: descriptionType,
    rule,
  } = BY_LEVEL[level];
  const type =
    allProps.family === "title"
      ? TITLE_TYPES[allProps.size ?? "default"]
      : HEADING_TYPES[allProps.size ?? levelSize];
  const withDivider = divider ?? true;
  const heading = (
    <Tag
      className={cn(type, "min-w-0 wrap-anywhere font-sans text-foreground")}
    >
      {title}
    </Tag>
  );

  return (
    <div
      data-slot="section-header"
      data-family={family}
      data-size={size ?? (family === "title" ? "default" : levelSize)}
      className={cn(
        action && "@container",
        withDivider && ["border-b pt-xs", rule, hairline.field],
        className,
      )}
      style={style}
      {...props}
    >
      <HeaderContent
        alignIconToTitle={iconAlignment === "title"}
        leadClassName={lead}
        icon={
          icon ? (
            <Icon
              name={icon}
              size={
                iconSize ??
                (family === "title"
                  ? size === "sm"
                    ? "sm"
                    : "md"
                  : levelIconSize)
              }
              fallback={iconFallback}
            />
          ) : null
        }
        description={
          description ? (
            <p className={cn(descriptionType, "min-w-0 text-muted-foreground")}>
              {description}
            </p>
          ) : null
        }
        action={action}
      >
        {titleSuffix ? (
          <span className="flex min-w-0 items-center gap-xs">
            {heading}
            <span className="shrink-0">{titleSuffix}</span>
          </span>
        ) : (
          <div className="min-w-0">{heading}</div>
        )}
      </HeaderContent>
    </div>
  );
}

export { SectionHeader };
