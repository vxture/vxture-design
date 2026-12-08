/**
 * Banner.tsx - 常驻提示条。
 * @package @vxture/design-ui
 * @layer Presentation
 * @category Components - Pattern
 *
 * 与 `Toast` 的分工：Toast 说"刚才那一下成了没有"，说完就走；Banner 说"这个页面
 * 现在处于什么状态"，只要状态还在就得一直看得见。所以本件不自动消失，`onDismiss`
 * 也只在状态可由用户主动接受时才给。
 *
 * 相对原实现：tone 从自有的五值（含 `ai`）改为共用的六档语气（见 `./tone`）——
 * 同一个语气在 StatusBadge 与本件有两套名字迟早对不上，`ai` 归 `brand`、
 * `error` 归 `danger`；图标由语气决定，不开 prop；新增 `action` 与 `onDismiss`。
 */

import * as React from "react";
import { cn } from "../../../utils/cn";
import { interactive } from "../../../styles/recipes";
import {
  notificationColumns,
  notificationTitle,
  notificationIcon,
  notificationActions,
  notificationTextColumn,
  notificationActionColumn,
  notificationCloseColumn,
} from "./notification-layout";
import { Icon } from "../../../icons";
import { toneIcons, toneSurfaceClasses, type Tone } from "../../tone";

export type BannerTone = Tone;

export interface BannerProps {
  readonly tone?: BannerTone;
  readonly title: React.ReactNode;
  readonly description?: React.ReactNode;
  readonly action?: React.ReactNode;
  /** 给了才出现关闭按钮——不是所有状态都允许用户自行消掉。 */
  readonly onDismiss?: () => void;
  /** 关闭钮的可访问名。默认「关闭提示」。 */
  readonly dismissLabel?: string;
  readonly className?: string;
}

function Banner({
  tone = "info",
  title,
  description,
  action,
  onDismiss,
  dismissLabel = "Dismiss",
  className,
}: BannerProps) {
  const iconName = toneIcons[tone];
  return (
    <div
      role="status"
      data-slot="banner"
      className={cn(
        "items-start rounded-xl border p-md",
        notificationColumns(!!iconName),
        toneSurfaceClasses[tone],
        className,
      )}
    >
      {iconName ? (
        <span data-slot="notification-icon" className={notificationIcon}>
          <Icon name={iconName} size="sm" aria-hidden="true" />
        </span>
      ) : null}
      <span
        data-slot="notification-title"
        className={cn(notificationTitle, notificationTextColumn(!!iconName))}
      >
        {title}
      </span>
      {description ? (
        <span
          data-slot="notification-description"
          className={cn(
            "row-start-2 col-end-[-1] min-w-0 break-words text-body-small opacity-muted",
            notificationTextColumn(!!iconName),
          )}
        >
          {description}
        </span>
      ) : null}
      {action ? (
        <div
          data-slot="notification-actions"
          className={cn(
            notificationActions,
            notificationActionColumn(!!iconName),
          )}
        >
          {action}
        </div>
      ) : null}
      {onDismiss ? (
        <button
          type="button"
          data-slot="notification-close"
          onClick={onDismiss}
          aria-label={dismissLabel}
          className={cn(
            "row-start-1 inline-flex size-control-md items-center justify-center rounded-md text-inherit opacity-muted hover:bg-accent hover:opacity-100",
            interactive,
            notificationCloseColumn(!!iconName),
          )}
        >
          <Icon name="x" size="sm" aria-hidden="true" />
        </button>
      ) : null}
    </div>
  );
}

export { Banner };
