/**
 * Alternate category layouts. Geometry is normalized, spacing and ink use DS tokens.
 * @package @vxture/design-ui
 * @layer Presentation
 * @category Components - Pattern
 */
import * as React from "react";
import type { BarChartDatum } from "./BarChart";
import type { CategorySeries } from "./CategorySeriesPlot";
import { cn } from "../../../utils/cn";
import { interactive } from "../../../styles/recipes";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "../../base/overlay/Tooltip";

export const CATEGORY_INKS = [
  "var(--chart-1)",
  "var(--chart-2)",
  "var(--chart-3)",
  "var(--chart-4)",
  "var(--chart-5)",
];
export type CategoryLayout = "horizontal" | "stacked" | "donut" | "matrix";
export function CategoryLayouts({
  data,
  series,
  variant,
  referenceValue,
  selectedKey,
  onSelectKey,
  formatValue: fmt,
  plotHeight,
  renderLabel,
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement> & {
  data: readonly BarChartDatum[];
  series: readonly CategorySeries[];
  variant: CategoryLayout;
  referenceValue?: number | undefined;
  selectedKey?: string | null | undefined;
  onSelectKey?: ((key: string | null) => void) | undefined;
  formatValue: (value: number) => string;
  plotHeight: string;
  renderLabel?: ((datum: BarChartDatum) => React.ReactNode) | undefined;
}) {
  const [pinned, setPinned] = React.useState<string | null>(null);
  const selected = selectedKey === undefined ? pinned : selectedKey;
  const value = (s: CategorySeries, key: string) => {
    const n = s.values[key];
    return n != null && Number.isFinite(n) ? n : null;
  };
  const references = data.flatMap((d) =>
    series.map((s) => s.references?.[d.key]),
  );
  const totals = data.map((d) =>
    series.reduce<number | null>((n, s) => {
      const v = value(s, d.key);
      return n === null || v === null ? null : n + Math.max(0, v);
    }, 0),
  );
  const values = data.flatMap((d) => series.map((s) => value(s, d.key)));
  const maximum = Math.max(
    1,
    referenceValue ?? 0,
    ...[
      ...values,
      ...references,
      ...(variant === "stacked" ? totals : []),
    ].filter((v): v is number => typeof v === "number" && Number.isFinite(v)),
  );
  const scale = maximum * 1.08;
  const label = (d: BarChartDatum) => renderLabel?.(d) ?? d.label;
  function select(key: string | null) {
    const next = selected === key ? null : key;
    setPinned(next);
    onSelectKey?.(next);
  }
  function tip(d: BarChartDatum) {
    return (
      <div className="flex flex-col gap-xs">
        <strong>{d.label}</strong>
        {series.map((s) => (
          <React.Fragment key={s.key}>
            <div className="flex justify-between gap-lg">
              <span>{s.label}</span>
              <span className="tabular-nums">
                {value(s, d.key) === null ? "\u2014" : fmt(value(s, d.key)!)}
              </span>
            </div>
            {s.referenceLabel && s.references && (
              <div className="flex justify-between gap-lg text-muted-foreground">
                <span>{s.referenceLabel}</span>
                <span className="tabular-nums">
                  {s.references[d.key] == null
                    ? "\u2014"
                    : fmt(s.references[d.key]!)}
                </span>
              </div>
            )}
          </React.Fragment>
        ))}
      </div>
    );
  }
  function point(d: BarChartDatum, content: React.ReactNode, extra?: string) {
    return (
      <Tooltip key={d.key}>
        <TooltipTrigger
          render={
            <button
              type="button"
              aria-label={`${d.label}: ${series.map((s) => `${s.label} ${value(s, d.key) === null ? "\u2014" : fmt(value(s, d.key)!)}`).join("; ")}`}
              aria-pressed={onSelectKey ? selected === d.key : undefined}
              className={cn(
                "min-w-0 rounded-sm text-body-small text-start",
                interactive,
                selected && selected !== d.key && "opacity-muted",
                extra,
              )}
              onClick={(e) => {
                e.stopPropagation();
                select(d.key);
              }}
            >
              {content}
            </button>
          }
        />
        <TooltipContent variant="surface">{tip(d)}</TooltipContent>
      </Tooltip>
    );
  }
  const root = {
    role: "group",
    ...props,
    className: cn("w-full min-w-0", className),
    onKeyDown: (e: React.KeyboardEvent<HTMLDivElement>) => {
      if (e.key === "Escape") {
        setPinned(null);
        onSelectKey?.(null);
      }
    },
    onClick: (e: React.MouseEvent<HTMLDivElement>) => {
      if (!(e.target as HTMLElement).closest("button")) {
        setPinned(null);
        onSelectKey?.(null);
      }
    },
  };
  if (variant === "donut") {
    const first = series[0],
      vals = data.map((d) => (first ? value(first, d.key) : null)),
      total = vals.reduce<number>((n, v) => n + Math.max(0, v ?? 0), 0),
      complete = vals.every((v) => v !== null && v >= 0);
    let offset = 0;
    return (
      <TooltipProvider>
        <div
          {...root}
          data-chart-layout="donut"
          className={cn(
            root.className,
            "flex flex-wrap items-center justify-start gap-lg",
          )}
        >
          <div
            className="relative flex aspect-square shrink-0 items-center justify-center"
            style={{
              width: `max(var(--spacing-media-2xl), ${plotHeight})`,
              height: `max(var(--spacing-media-2xl), ${plotHeight})`,
              maxWidth: "100%",
            }}
          >
            <svg
              viewBox="0 0 100 100"
              className="size-full -rotate-90"
              role="img"
              aria-label={complete ? fmt(total) : "\u2014"}
            >
              <circle
                cx="50"
                cy="50"
                r="39"
                fill="none"
                stroke="var(--muted)"
                strokeWidth="12"
              />
              {complete &&
                total > 0 &&
                data.map((d, i) => {
                  const portion = ((vals[i] ?? 0) / total) * 100,
                    start = offset;
                  offset += portion;
                  return (
                    <circle
                      key={d.key}
                      cx="50"
                      cy="50"
                      r="39"
                      pathLength="100"
                      fill="none"
                      stroke={CATEGORY_INKS[i % CATEGORY_INKS.length]}
                      strokeWidth="12"
                      strokeDasharray={`${portion} ${100 - portion}`}
                      strokeDashoffset={-start}
                    />
                  );
                })}
            </svg>
            <strong className="absolute text-heading-sm text-primary-text tabular-nums">
              {complete ? fmt(total) : "\u2014"}
            </strong>
          </div>
          <div
            data-slot="donut-legend"
            className="flex w-full min-w-0 max-w-overlay-sm flex-col gap-0"
          >
            {data.map((d, i) =>
              point(
                d,
                <span
                  data-slot="donut-legend-row"
                  className="group flex h-control-md items-center justify-between gap-sm"
                >
                  <span className="flex min-w-0 items-center gap-sm">
                    <span
                      className="size-xs shrink-0 rounded-full"
                      style={{
                        background: CATEGORY_INKS[i % CATEGORY_INKS.length],
                      }}
                    />
                    <span
                      data-slot="donut-label"
                      className={cn(
                        "origin-left truncate transition-transform duration-fast motion-reduce:transition-none",
                        vals[i] !== null &&
                          "group-hover:scale-110 group-focus-within:scale-110",
                      )}
                    >
                      {label(d)}
                    </span>
                  </span>
                  <span
                    data-slot="donut-value"
                    data-unknown={vals[i] === null || undefined}
                    className={cn(
                      "origin-right tabular-nums transition-transform duration-fast motion-reduce:transition-none",
                      vals[i] !== null &&
                        "group-hover:scale-110 group-focus-within:scale-110",
                    )}
                  >
                    {vals[i] === null ? "\u2014" : fmt(vals[i]!)}
                  </span>
                </span>,
                "group px-xs py-0 hover:bg-accent focus-visible:bg-accent",
              ),
            )}
          </div>
        </div>
      </TooltipProvider>
    );
  }
  if (variant === "matrix")
    return (
      <TooltipProvider>
        <div
          {...root}
          data-chart-layout="matrix"
          className={cn(root.className, "flex flex-col justify-around gap-sm")}
          style={{ minHeight: plotHeight }}
        >
          <div className="flex items-center gap-sm text-body-small text-muted-foreground">
            <span className="w-table-col-fixed shrink-0" />
            {series.map((s) => (
              <span key={s.key} className="min-w-0 flex-1 text-center">
                {s.label}
              </span>
            ))}
          </div>
          {data.map((d) =>
            point(
              d,
              <span className="flex items-center gap-sm">
                <span className="w-table-col-fixed shrink-0 truncate">
                  {label(d)}
                </span>
                {series.map((s) => (
                  <span
                    key={s.key}
                    className={cn(
                      "min-w-0 flex-1 rounded-sm px-xs py-sm text-center tabular-nums",
                      value(s, d.key) === null
                        ? "bg-muted text-muted-foreground"
                        : value(s, d.key)! > 0
                          ? "bg-warning-muted text-warning-text"
                          : "bg-muted text-muted-foreground",
                    )}
                  >
                    {value(s, d.key) === null
                      ? "\u2014"
                      : fmt(value(s, d.key)!)}
                  </span>
                ))}
              </span>,
            ),
          )}
        </div>
      </TooltipProvider>
    );
  return (
    <TooltipProvider>
      <div
        {...root}
        data-chart-layout={variant}
        className={cn(root.className, "flex flex-col justify-around gap-md")}
        style={{ minHeight: plotHeight }}
      >
        {data.map((d, index) => {
          const reference =
            series.find((s) => s.references)?.references?.[d.key] ??
            referenceValue;
          const total =
            variant === "stacked" ? totals[index] : value(series[0]!, d.key);
          const extent = Math.max(total ?? 0, reference ?? 0) * 1.08;
          return point(
            d,
            <span className="flex items-center gap-sm">
              <span className="w-table-col-fixed shrink-0 truncate">
                {label(d)}
              </span>
              <span className="relative min-w-0 flex-1 h-sm rounded-full">
                <span
                  className="absolute inset-y-0 start-0 rounded-full bg-muted"
                  style={{ width: `${(extent / scale) * 100}%` }}
                />
                {variant === "stacked"
                  ? (() => {
                      let start = 0;
                      return series.map((s, i) => {
                        const v = value(s, d.key),
                          left = start;
                        start += v ?? 0;
                        return v !== null ? (
                          <span
                            key={s.key}
                            className="absolute inset-y-0"
                            style={{
                              left: `${(left / scale) * 100}%`,
                              width: `${(Math.max(0, v) / scale) * 100}%`,
                              background:
                                CATEGORY_INKS[i % CATEGORY_INKS.length],
                            }}
                          />
                        ) : null;
                      });
                    })()
                  : series.map((s, i) => {
                      const v = value(s, d.key);
                      return v !== null ? (
                        <span
                          key={s.key}
                          className="absolute inset-y-0 start-0 rounded-full"
                          style={{
                            width: `${(Math.max(0, v) / scale) * 100}%`,
                            background: CATEGORY_INKS[i % CATEGORY_INKS.length],
                          }}
                        />
                      ) : null;
                    })}
                {reference != null && (
                  <span
                    aria-hidden
                    className="pointer-events-none absolute border-s border-dashed border-muted-foreground/30"
                    style={{
                      left: `${(reference / scale) * 100}%`,
                      top: "calc(var(--space-xs) * -1)",
                      height: "calc(var(--space-sm) + var(--space-xs) * 2)",
                      maxWidth: `${(extent / scale) * 100}%`,
                    }}
                  />
                )}
              </span>
              <span className="w-table-col-fixed shrink-0 text-end tabular-nums text-primary-text">
                {total === null ? "\u2014" : fmt(total!)}
              </span>
            </span>,
            "py-sm",
          );
        })}
        <div
          aria-hidden
          className="flex items-center gap-sm text-body-small text-muted-foreground"
        >
          <span className="w-table-col-fixed shrink-0" />
          <span className="flex min-w-0 flex-1 justify-between">
            <span>{fmt(0)}</span>
            <span>{fmt(maximum / 2)}</span>
            <span>{fmt(maximum)}</span>
          </span>
          <span className="w-table-col-fixed shrink-0" />
        </div>
      </div>
    </TooltipProvider>
  );
}
