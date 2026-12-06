/**
 * FactList.tsx - 右对齐的若干「键 值」。
 * @package @vxture/design-ui
 * @layer Presentation
 * @category Components - Pattern
 *
 * 与 `MetricCardProps.tags` 的分工：tags 与读数同行、彼此并列、无层级；本件是两级
 * 的键值对，且各行可独立带语气（"逾期 3" 要能自己变红）。塞进 tags 会把键值压成一
 * 串文字（2026-08-06，admin 经营指标 9 处）。
 */

import * as React from "react";
import { cn } from "../../../utils/cn";
import type { StatusBadgeTone } from "../../base/display/StatusBadge";

export interface Fact {
  readonly label: React.ReactNode;
  readonly value: React.ReactNode;
  readonly tone?: StatusBadgeTone;
}

const FACT_TONE: Record<StatusBadgeTone, string> = {
  neutral: "",
  brand: "text-primary-text",
  info: "text-info-text",
  success: "text-success-text",
  warning: "text-warning-text",
  danger: "text-destructive-text",
};

export interface FactListProps {
  readonly facts: readonly Fact[];
  readonly className?: string;
}

function FactList({ facts, className }: FactListProps) {
  return (
    <dl
      className={cn(
        "grid min-w-0 grid-cols-[auto_minmax(0,1fr)] items-baseline gap-x-sm gap-y-xs",
        className,
      )}
    >
      {facts.map((fact, index) => {
        const tone = fact.tone ?? "neutral";
        return (
          <div key={index} className="contents">
            {/* Labels stay neutral; semantic tone highlights only the value. */}
            <dt
              className={cn(
                "text-label-default font-normal text-muted-foreground",
              )}
            >
              {fact.label}
            </dt>
            <dd
              className={cn(
                "min-w-0 break-words text-title-default",
                tone === "neutral" ? "text-foreground" : FACT_TONE[tone],
              )}
            >
              {fact.value}
            </dd>
          </div>
        );
      })}
    </dl>
  );
}

export { FactList };
