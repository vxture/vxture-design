/**
 * ViewModeSwitch - Compatibility facade for the shared SegmentedControl.
 * Owns only the two view choices, labels and disabled explanation.
 * Geometry, selection, focus and keyboard behavior belong to SegmentedControl.
 * @package @vxture/design-ui
 * @layer Presentation
 * @category Components - Pattern
 */

import { SegmentedControl } from "../../base/form/SegmentedControl";

export type ViewModeSwitchValue = "list" | "cards";

export interface ViewModeSwitchProps {
  readonly value: ViewModeSwitchValue;
  readonly onChange: (value: ViewModeSwitchValue) => void;
  /** 整组的无障碍名，例如"账单展示方式"。 */
  readonly ariaLabel?: string;
  /** 两个选项各自的无障碍名。默认英文，做 i18n 的消费方传入。 */
  readonly labels?: { list?: string; cards?: string };
  /**
   * 停用卡片档，并说明原因。
   *
   * 入口保留、但不假装它还会响应——**一个永远按不动又不说为什么的按钮，比没有
   * 这个按钮更糟**。原因会挂在 `title` 与 `aria-description` 上，鼠标停留和读屏
   * 器都拿得到（owner 2026-08-07 判：卡片视图退役，切换按钮保留禁用）。
   */
  readonly cardsDisabledReason?: string;
  readonly className?: string;
  readonly appearance?: "rounded" | "joined";
}

export function ViewModeSwitch({
  value,
  onChange,
  ariaLabel = "View mode",
  labels,
  cardsDisabledReason,
  className,
  appearance = "joined",
}: ViewModeSwitchProps) {
  return (
    <span data-slot="view-mode-switch" className="inline-flex">
      <SegmentedControl<ViewModeSwitchValue>
        value={value}
        onChange={(next) => {
          if (next !== value) onChange(next);
        }}
        appearance={appearance}
        ariaLabel={ariaLabel}
        {...(className !== undefined ? { className } : {})}
        items={[
          {
            value: "list",
            icon: "list-bullets",
            ariaLabel: labels?.list ?? "List view",
            title: labels?.list ?? "List view",
          },
          {
            value: "cards",
            icon: "squares-four",
            ariaLabel: labels?.cards ?? "Card view",
            title: cardsDisabledReason ?? labels?.cards ?? "Card view",
            ...(cardsDisabledReason
              ? { disabled: true, description: cardsDisabledReason }
              : {}),
          },
        ]}
      />
    </span>
  );
}
