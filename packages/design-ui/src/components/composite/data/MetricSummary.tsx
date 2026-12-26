/**
 * Compact statistics for a view-header description, distinct from metric cards.
 * @package @vxture/design-ui
 * @layer Presentation
 * @category Components - Pattern
 */
import * as React from "react";
import { Icon, type IconName } from "../../../icons";
import { cn } from "../../../utils/cn";
import { interactive } from "../../../styles/recipes";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "../../base/overlay/Tooltip";

type MetricSummaryAction =
  | {
      readonly href: string;
      readonly onClick?: React.MouseEventHandler<HTMLAnchorElement>;
      readonly onActivate?: never;
    }
  | {
      readonly href?: never;
      readonly onClick?: never;
      readonly onActivate: () => void;
    }
  | {
      readonly href?: never;
      readonly onClick?: never;
      readonly onActivate?: never;
    };

export type MetricSummaryItem = MetricSummaryAction & {
  readonly id: string;
  readonly label: string;
  /** Null means unknown; zero is a valid reading. */
  readonly value: string | number | null;
  readonly unit?: string;
  readonly icon?: IconName;
  readonly active?: boolean;
  readonly disabled?: boolean;
  readonly target?: "value" | "label";
  readonly accessibleLabel?: string;
  /** Optional metric explanation, available on hover and keyboard focus. */
  readonly hint?: React.ReactNode;
};

export interface MetricSummaryProps {
  readonly items: readonly MetricSummaryItem[];
  readonly "aria-label": string;
  readonly className?: string;
}

/** Phrasing content: safe inside ViewHeader's description paragraph. */
export function MetricSummary({
  items,
  className,
  "aria-label": label,
}: MetricSummaryProps) {
  return (
    <span
      role="group"
      aria-label={label}
      data-slot="metric-summary"
      className={cn(
        "flex max-w-full flex-wrap items-baseline gap-x-lg gap-y-xs text-body-default",
        className,
      )}
    >
      {items.map((item) => {
        const missing = item.value === null;
        const unavailable = missing || item.disabled;
        const actionable = !!(item.href || item.onActivate);
        const value = (
          <span className="tabular-nums font-semibold">
            {missing ? "\u2014" : item.value}
          </span>
        );
        const name =
          item.accessibleLabel ??
          [item.label, missing ? "\u2014" : item.value, item.unit]
            .filter((part) => part !== undefined)
            .join(" ");
        const content = item.target === "label" ? item.label : value;
        const classes = cn(
          interactive,
          "inline-flex items-baseline justify-center rounded-sm px-xs cursor-pointer no-underline hover:no-underline",
          item.active
            ? "bg-primary text-primary-foreground hover:bg-primary-hover"
            : "text-primary-text hover:bg-primary-muted hover:text-primary-muted-foreground",
        );
        const target =
          !actionable || unavailable ? (
            <span
              aria-disabled={actionable && unavailable ? true : undefined}
              className={cn(
                "inline-flex items-baseline",
                item.target !== "label" && "text-foreground",
                unavailable && "text-muted-foreground",
              )}
            >
              {content}
            </span>
          ) : item.href ? (
            <a
              href={item.href}
              onClick={item.onClick}
              aria-label={name}
              aria-current={item.active ? "true" : undefined}
              className={classes}
            >
              {content}
            </a>
          ) : (
            <button
              type="button"
              onClick={item.onActivate}
              aria-label={name}
              aria-pressed={item.active ?? false}
              className={classes}
            >
              {content}
            </button>
          );
        const describedTarget = item.hint ? (
          <Tooltip>
            <TooltipTrigger render={target} />
            <TooltipContent className="max-w-panel-md">
              {item.hint}
            </TooltipContent>
          </Tooltip>
        ) : (
          target
        );
        return (
          <span
            key={item.id}
            data-slot="metric-summary-item"
            className="inline-flex max-w-full items-baseline gap-xs text-muted-foreground"
          >
            {item.icon && (
              <Icon
                name={item.icon}
                size="sm"
                aria-hidden="true"
                className="shrink-0"
              />
            )}
            {item.target === "label" ? (
              describedTarget
            ) : (
              <span>{item.label}</span>
            )}
            {item.target === "label" ? value : describedTarget}
            {item.unit && <span className="text-body-small">{item.unit}</span>}
          </span>
        );
      })}
    </span>
  );
}
