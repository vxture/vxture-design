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
    iconSize: "xl",
    lead: "gap-x-md",
    description: "text-body",
    rule: "pb-md",
  },
  3: {
    tag: "h3",
    size: "default",
    iconSize: "lg",
    lead: "gap-x-sm",
    description: "text-body-small",
    rule: "pb-sm",
  },
  4: {
    tag: "h4",
    size: "sm",
    iconSize: "md",
    lead: "gap-x-sm",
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
  /* 有图标三列（图标 | 标题 | 动作），无图标两列——空的图标列也会吃掉一道列间距，
     标题就不贴左了。 */
  const hasIcon = Boolean(icon);
  const titleCol = hasIcon ? "col-start-2" : "col-start-1";
  const actionCol = hasIcon ? "col-start-3" : "col-start-2";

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
        "grid items-center gap-y-2xs",
        lead,
        withDivider && ["border-b", rule, hairline.field],
        className,
      )}
      style={{
        // 布局骨架，不是视觉取值：列模板没有对应的 token 工具类。
        gridTemplateColumns: hasIcon
          ? "auto minmax(0, 1fr) auto"
          : "minmax(0, 1fr) auto",
        ...style,
      }}
      {...props}
    >
      {icon ? (
        <span
          className="col-start-1 row-start-1 flex text-primary-text"
          aria-hidden="true"
        >
          <Icon
            name={icon}
            size={iconSize ?? levelIconSize}
            fallback={iconFallback}
          />
        </span>
      ) : null}
      {titleSuffix ? (
        <span
          className={cn(
            titleCol,
            "col-end-[-1] row-start-1 flex min-w-0 items-center gap-xs sm:col-end-auto",
          )}
        >
          {heading}
          <span className="shrink-0">{titleSuffix}</span>
        </span>
      ) : (
        <div
          className={cn(
            titleCol,
            "col-end-[-1] row-start-1 min-w-0 sm:col-end-auto",
          )}
        >
          {heading}
        </div>
      )}
      {action ? (
        <div
          className={cn(
            actionCol,
            "row-start-3 flex flex-wrap items-center justify-end gap-sm sm:row-start-1",
            description ? "self-end sm:row-span-2" : "self-center",
          )}
        >
          {action}
        </div>
      ) : null}
      {description ? (
        <p
          className={cn(
            titleCol,
            "col-end-[-1] row-start-2 min-w-0 sm:col-end-auto",
            descriptionType,
            "text-muted-foreground",
          )}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}

export { SectionHeader };
