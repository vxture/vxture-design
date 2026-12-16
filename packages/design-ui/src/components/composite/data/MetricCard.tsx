/**
 * MetricCard.tsx - 单个指标读数。
 * @package @vxture/design-ui
 * @layer Presentation
 * @category Components - Pattern
 *
 * Values use semantic heading-lg (20px in default preference); cards align consistently.
 * 指标卡成排
 * 出现，大展示字会让四张卡各自都在喊。读数不是标题，落在 `<span>` 上。
 *
 * **尺寸按头部统计定**（owner 2026-08-06，取自 service-monitor 的既有实现）：
 * 内边距 16/24 而非 32/32。这类卡永远是"页头下面那一排"，占地小才排得开；
 * 此前的大内边距没有任何调用点真正需要，留着只会让一排卡把首屏吃掉。
 *
 * 功能图标与标签区域顶部对齐；读数和增量优先同行、底部对齐，空间不足时自然换行。
 * 装饰底纹独立居中，不参与内容布局。
 *
 * 右侧一枚极浅的柱状图底纹，说明"这里是统计数字"。装饰而已：`aria-hidden`、
 * 不接指针事件。带图标的卡用静图，不带图标的卡用动图——底纹与图标是同一个
 * 位置上的视觉符号，两个都动就会互相抢（见 statWatermark）。
 *
 * 底纹 48px 见方、纵向居中、距右 16px（owner 2026-08-06 定尺），是背景层，
 * 文字在其上层。
 *
 * Default layout keeps the operational readout. Summary is a distinct product-home recipe
 * with a small label, larger neutral value, unit and explicit drill-in action.
 * 没有 `variant`。曾有 default / compact 两档，差别是"松/紧 + 有无图标"；
 * 尺寸统一收小之后，剩下的差别只是图标传不传，那是一个参数不是一个档位。
 *
 * 顶缘色条 2px（border-t-medium）——V3 的原文即"语义色只走顶部 2px 描边"；
 * 4px 那一档是侧栏指示条这类结构件的宽度，放在卡顶像贴了胶带。
 *
 * 相对原实现：`icon` 从 `ReactNode` 收为 `IconName`；裸值换成刻度。
 */

import * as React from "react";
import { Icon, type IconName } from "../../../icons";
import { cn } from "../../../utils/cn";
import { interactive } from "../../../styles/recipes";
import { Button } from "../../base/form/Button";
import { Card, CardContent } from "../../base/display/Card";
import { STAT_WATERMARK_ANIMATED, STAT_WATERMARK_STILL } from "./statWatermark";
import {
  StatusBadge,
  type StatusBadgeTone,
} from "../../base/display/StatusBadge";
import { toneEdgeClasses } from "../../tone";

export interface MetricCardProps {
  readonly label: React.ReactNode;
  readonly value: React.ReactNode;
  /** Overview readout with a small label/icon, prominent value and optional drill-in. */
  readonly layout?: "default" | "summary" | "strip";
  readonly unit?: React.ReactNode;
  readonly action?: React.ReactNode;
  /** Summary/strip drill-in belongs to one text target, never an extra arrow. */
  readonly href?: string;
  readonly linkTarget?: "label" | "value";
  readonly onLinkClick?: React.MouseEventHandler<HTMLAnchorElement>;
  /**
   * 标签行内 `?` 的说明文字：这个指标怎么算出来的。不给则不出图标。
   *
   * 与 `description` 分工：`description` 是卡面上常驻的一行补充，占版面；口径说明
   * 往往是整句（"按创建时间统计"、"billing.payments, pay_status=paid"），常驻会把
   * 一排指标卡撑成一排段落，所以收进 `?` 里按需展开。
   *
   * 与 `StatCard.help` 同一形状——同一件事不该在两件上有两种待遇
   * （2026-08-05：admin 总览为此自建了 DetailTip，三处卡片各挂一份）。
   */
  readonly help?: string;
  /**
   * 读数旁的一句补充，与 `tags` 同行。**不另起一行**：卡就是两行——标签行与读数行
   * （owner 2026-08-06）。此前它落在页脚，一张只有"—"的卡会被撑出大片空白。
   */
  readonly description?: React.ReactNode;
  readonly icon?: IconName;
  /** 环比、同比一类的变化量，渲染为 StatusBadge。 */
  readonly trend?: React.ReactNode;
  readonly trendTone?: StatusBadgeTone;
  /**
   * 读数旁的补充口径，0..n 条，与读数同行换行排布。
   *
   * 与 `trend` 分开是因为语义不同：`trend` 是这一个读数的变化量（单个、有涨跌
   * 方向、自带 tone）；`tags` 是同一读数的分项或口径说明（"筛选 12"、"运营口径"、
   * "影响租户 3"），彼此并列、没有方向、颜色跟随整卡语气——admin 的既有实现里
   * 它们就是 `.vx-tenant-summary__item em { color: var(--tenant-tone) }`，
   * 跟随而非独立着色（2026-08-05 对照 admin 41 处调用点）。
   */
  readonly tags?: readonly React.ReactNode[];
  /**
   * 整块的语气：顶缘色条、图标、读数同色，不染底。一排指标卡靠色条区分归属，
   * 底色染满会盖过读数本身。
   *
   * 默认 `brand`。`neutral` 有专门的含义——**数据缺失的占位卡**（读数是"—"）：
   * 它不是一种语气，是"这里还没有值"，所以整卡退到灰而不是挑一个颜色来假装
   * 有状态（owner 2026-08-06）。日常用的是 brand / info / success / warning /
   * danger 五档。
   */
  readonly tone?: StatusBadgeTone;
  readonly className?: string;
}

function MetricCard({
  label,
  value,
  help,
  description,
  icon,
  trend,
  trendTone = "neutral",
  tags,
  tone = "brand",
  layout = "default",
  unit,
  action,
  href,
  linkTarget = "value",
  onLinkClick,
  className,
}: MetricCardProps) {
  if (layout === "summary" || layout === "strip") {
    const linkClass = cn(
      interactive,
      "w-fit max-w-full rounded-xs no-underline hover:text-primary hover:no-underline",
    );
    const readout = (
      <>
        {value}
        {unit && (
          <span className="ml-xs text-body-small text-muted-foreground">
            {unit}
          </span>
        )}
      </>
    );
    const content = (
      <CardContent className="flex min-w-0 flex-col gap-xs px-lg">
        <div className="flex min-w-0 items-center gap-sm text-muted-foreground">
          {icon && (
            <Icon
              name={icon}
              size="sm"
              aria-hidden="true"
              className="shrink-0 text-primary"
            />
          )}
          {href && linkTarget === "label" ? (
            <a
              data-slot="metric-link"
              href={href}
              onClick={onLinkClick}
              className={cn("min-w-0 truncate text-body-default", linkClass)}
            >
              {label}
            </a>
          ) : (
            <span className="min-w-0 truncate text-body-default">{label}</span>
          )}
          {help && (
            <Button
              variant="ghost"
              size="icon-default"
              aria-label={help}
              title={help}
            >
              <Icon name="help" size="sm" aria-hidden="true" />
            </Button>
          )}
          {action}
        </div>
        <div
          data-slot="metric-value-row"
          className="flex min-w-0 flex-wrap items-baseline gap-xs text-foreground"
        >
          {href && linkTarget === "value" ? (
            <a
              data-slot="metric-link"
              href={href}
              onClick={onLinkClick}
              aria-label={typeof label === "string" ? label : undefined}
              className={cn(
                "break-words",
                layout === "strip"
                  ? "text-display-xs tabular-nums"
                  : "text-heading-xl",
                linkClass,
              )}
            >
              {readout}
            </a>
          ) : (
            <span
              className={cn(
                "break-words",
                layout === "strip"
                  ? "text-display-xs tabular-nums"
                  : "text-heading-xl",
              )}
            >
              {readout}
            </span>
          )}
          {trend && <StatusBadge tone={trendTone}>{trend}</StatusBadge>}
          {tags?.map((tag, index) => (
            <StatusBadge key={index} tone={tone}>
              {tag}
            </StatusBadge>
          ))}
        </div>
        {layout !== "strip" && description && (
          <span className="text-body-small text-muted-foreground">
            {description}
          </span>
        )}
      </CardContent>
    );
    return layout === "strip" ? (
      <div
        data-slot="metric-card"
        data-layout="strip"
        className={cn("min-w-0", className)}
      >
        {content}
      </div>
    ) : (
      <Card
        data-slot="metric-card"
        data-layout="summary"
        appearance="data"
        className={cn(
          "relative overflow-hidden border-t-medium py-md",
          toneEdgeClasses[tone],
          className,
        )}
      >
        {content}
      </Card>
    );
  }
  return (
    <Card
      data-slot="metric-card"
      className={cn(
        "relative overflow-hidden border-t-medium py-md",
        toneEdgeClasses[tone],
        className,
      )}
    >
      <span
        aria-hidden="true"
        style={{
          backgroundImage: `url("${icon ? STAT_WATERMARK_STILL : STAT_WATERMARK_ANIMATED}")`,
        }}
        className={cn(
          "pointer-events-none absolute right-md top-1/2 size-media-sm -translate-y-1/2",
          // 浓淡由素材本身定，不再另设 opacity 档。
          "bg-contain bg-center bg-no-repeat",
        )}
      />
      <CardContent className="relative flex flex-col px-lg">
        <div className="flex items-start gap-md">
          {/* 图标在左、不套填充块：右侧的填充图标块会和读数抢视觉重心，
              而一排卡片并列时，左侧对齐的图标本身就是分组线索。 */}
          {icon ? (
            <Icon
              name={icon}
              size="lg"
              aria-hidden="true"
              className="shrink-0"
            />
          ) : null}
          <div className="flex min-w-0 flex-1 flex-col gap-xs">
            <span className="flex min-w-0 items-center gap-xs text-label-lg text-muted-foreground">
              <span className="truncate">{label}</span>
              {help ? (
                <Button
                  variant="ghost"
                  size="icon-default"
                  aria-label={help}
                  title={help}
                  className="shrink-0"
                >
                  <Icon name="help" size="sm" aria-hidden="true" />
                </Button>
              ) : null}
            </span>
            <div className="flex min-w-0 flex-col items-start gap-xs">
              <div
                className="flex min-w-0 flex-wrap items-end gap-xs"
                data-slot="metric-value-row"
              >
                {/* 读数继承整卡语气色（admin 的读数即语气色本体）；neutral 档的
                  继承色是 muted-foreground，读数会跟标签一个灰，退回 foreground。 */}
                <span
                  className={cn(
                    "text-heading-lg break-words",
                    tone === "neutral" && "text-foreground",
                  )}
                >
                  {value}
                </span>
                {trend ? (
                  <StatusBadge tone={trendTone}>{trend}</StatusBadge>
                ) : null}
                {/* 标跟随整卡语气：一排卡片里，标的颜色是"属于哪张卡"的线索，
                  各自独立着色会把这条线索打散。 */}
                {tags?.map((tag, index) => (
                  <StatusBadge key={index} tone={tone}>
                    {tag}
                  </StatusBadge>
                ))}
              </div>
              {description ? (
                <span className="min-w-0 text-body-small text-muted-foreground">
                  {description}
                </span>
              ) : null}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

export { MetricCard };
