/**
 * Labeled discrete stages with a separate, host-reported completion value.
 * @package @vxture/design-ui
 * @layer Presentation
 * @category Components - Data
 */
import * as React from "react";

export interface ProgressStage {
  readonly id: string;
  readonly label: string;
  readonly state: "complete" | "current" | "pending";
}
export interface StageProgressProps {
  readonly label: string;
  readonly percent: number;
  readonly stages: readonly ProgressStage[];
  readonly running?: boolean;
}

export function StageProgress({
  label,
  percent,
  stages,
  running = false,
}: StageProgressProps) {
  const value = Number.isFinite(percent)
    ? Math.round(Math.min(100, Math.max(0, percent)))
    : 0;
  const id = React.useId();
  return (
    <div
      data-slot="stage-progress"
      data-running={running}
      className="flex min-w-0 flex-col gap-sm"
    >
      <div className="flex items-center justify-between gap-sm text-body-small">
        <span id={id} className="min-w-0 text-muted-foreground">
          {label}
        </span>
        <span className="shrink-0 tabular-nums text-primary-text">
          {value}%
        </span>
      </div>
      <div
        role="progressbar"
        aria-labelledby={id}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={value}
      >
        <div className="flex gap-2xs" aria-hidden="true">
          {stages.map((stage) => (
            <span
              key={stage.id}
              data-state={stage.state}
              className="vx-stage-track"
            />
          ))}
        </div>
      </div>
      <ol className="flex gap-2xs text-label-small text-muted-foreground">
        {stages.map((stage) => (
          <li
            key={stage.id}
            aria-current={stage.state === "current" ? "step" : undefined}
            data-state={stage.state}
            className="min-w-0 flex-1 wrap-anywhere"
          >
            {stage.label}
          </li>
        ))}
      </ol>
    </div>
  );
}
