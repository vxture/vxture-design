/**
 * Input.tsx - 单行输入（shadcn 惯例）。
 * @package @vxture/design-ui
 * @layer Presentation
 * @category Components - Form
 *
 * 视觉规格取 shadcn vega，尺度与取色走 T2。相对上游的差异：
 * - 焦点环、禁用态、失效态由配方层提供，不在此手写——手写就会和别的控件漂移。
 * - `shadow-xs` → `shadow-raised`：同一个值，但保留语义名。
 *
 * **移动端 16px、md 起 14px** 是照抄上游的：iOS Safari 在字号小于 16px 的输入框
 * 获得焦点时会自动放大整个页面，且不可关闭。这不是排版偏好，是平台行为规避。
 */

import * as React from "react";
import { Input as InputPrimitive } from "@base-ui/react/input";
import type { DSBaseProps } from "../../../utils/base-ui";
import { cn } from "../../../utils/cn";
import {
  controlHeight,
  controlPadding,
  controlMobileValue,
  controlValue,
  type ControlSize,
  interactive,
  invalid,
} from "../../../styles/recipes";

export interface InputProps extends Omit<
  DSBaseProps<InputPrimitive.Props>,
  "size"
> {
  readonly size?: ControlSize;
  readonly htmlSize?: number;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  function Input(
    { className, type, size = "default", htmlSize, ...props },
    ref,
  ) {
    return (
      <InputPrimitive
        ref={ref}
        type={type}
        size={htmlSize}
        data-size={size}
        data-slot="input"
        className={cn(
          "flex w-full min-w-0 rounded-md border border-control-border hover:not-disabled:not-focus-within:not-aria-invalid:border-stroke-emphasis",
          // 底色透明：输入框要贴着所在表面（卡片上是卡片色，页面上是页面色）。
          // 暗色下给一层浅填充，否则纯描边框在深底上几乎看不见。
          "bg-transparent shadow-raised dark:bg-input/30",
          controlHeight[size],
          controlPadding[size],
          controlValue[size],
          controlMobileValue[size],
          "max-md:leading-tight text-foreground placeholder:text-muted-foreground",
          "file:inline-flex file:border-0 file:bg-transparent file:text-label-lg file:text-foreground",
          interactive,
          invalid,
          "disabled:cursor-not-allowed",
          className,
        )}
        {...props}
      />
    );
  },
);

Input.displayName = "Input";
