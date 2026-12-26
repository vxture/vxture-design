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

import { textRoles } from "../../../styles/recipes";
import * as React from "react";
import { cn } from "../../../utils/cn";
import type { IconName } from "../../../icons";
import { DetailPair } from "../structure/DetailPair";
import type { StatusBadgeTone } from "../../base/display/StatusBadge";

export interface Fact {
  readonly label: React.ReactNode;
  readonly icon?: IconName;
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
    <dl className={cn("flex min-w-0 flex-col text-body-default", className)}>
      {facts.map((fact, index) => {
        const tone = fact.tone ?? "neutral";
        return (
          <DetailPair
            key={index}
            label={fact.label}
            icon={fact.icon}
            compact
            className="grid min-w-0 grid-cols-[minmax(0,1fr)_minmax(0,2fr)] items-baseline gap-x-md border-b border-dashed border-border py-sm last:border-0"
            labelClassName="min-w-0"
            valueClassName={cn(
              "min-w-0 break-words",
              textRoles.value,
              tone === "neutral" ? "text-foreground" : FACT_TONE[tone],
            )}
          >
            {fact.value}
          </DetailPair>
        );
      })}
    </dl>
  );
}

export { FactList };
