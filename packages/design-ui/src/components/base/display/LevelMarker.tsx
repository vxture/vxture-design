/**
 * LevelMarker.tsx - 等级记号：L1–L5 的圆形底座。
 * @package @vxture/design-ui
 * @layer Presentation
 * @category Components - Display
 *
 * 它是**底座**，不管里面放什么：数字、图标、徽章图都由调用方给（owner 2026-08-06）。
 * 等级到内容的映射是业务判断——"第几名配哪张徽章"、"哪一档套餐叫什么"，DS 不知道。
 *
 * 使用扁平语义底色与前景色，不再叠渐变、外发光或内高光。
 *
 * 语气不进这件：等级色是单色相的五档明度（见 color-policy 的 LEVEL_RAMP），
 * 与六个意图族正交——一个"五级"不是一种成功或警告。
 */

import * as React from "react";
import { cn } from "../../../utils/cn";

export type Level = 1 | 2 | 3 | 4 | 5;

/* 变量名逐条写出而非按 level 拼接：拼出来的 var 名 grep 不到，改 token 时找不着用处。 */
const LEVEL_VARS: Record<Level, { fill: string; deep: string; fg: string }> = {
  1: { fill: "--level-1", deep: "--level-1-deep", fg: "--level-1-foreground" },
  2: { fill: "--level-2", deep: "--level-2-deep", fg: "--level-2-foreground" },
  3: { fill: "--level-3", deep: "--level-3-deep", fg: "--level-3-foreground" },
  4: { fill: "--level-4", deep: "--level-4-deep", fg: "--level-4-foreground" },
  5: { fill: "--level-5", deep: "--level-5-deep", fg: "--level-5-foreground" },
};

const BY_SIZE = {
  sm: "size-badge-sm text-label-small",
  md: "size-badge-lg text-label-lg",
} as const;

export interface LevelMarkerProps {
  readonly level: Level;
  /** 记号里的内容：名次数字、图标、徽章图。 */
  readonly children?: React.ReactNode;
  readonly size?: keyof typeof BY_SIZE;
  /** 读屏器读到的说法（"第 1 名"、"企业版"）——数字本身说明不了它是什么。 */
  readonly "aria-label"?: string;
  readonly className?: string;
}

function LevelMarker({
  level,
  children,
  size = "md",
  "aria-label": ariaLabel,
  className,
}: LevelMarkerProps) {
  const vars = LEVEL_VARS[level];

  return (
    <span
      {...(ariaLabel !== undefined
        ? { role: "img", "aria-label": ariaLabel }
        : { "aria-hidden": true })}
      style={{
        backgroundColor: `var(${vars.fill})`,
        color: `var(${vars.fg})`,
      }}
      className={cn(
        "inline-grid shrink-0 place-items-center rounded-full font-bold tabular-nums",
        BY_SIZE[size],
        className,
      )}
    >
      {children}
    </span>
  );
}

export { LevelMarker };
