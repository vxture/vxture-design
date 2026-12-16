/**
 * Textarea.tsx - 多行输入（shadcn 惯例）。
 * @package @vxture/design-ui
 * @layer Presentation
 * @category Components - Form
 *
 * 视觉规格取 shadcn vega。与 Input 共用同一套边框、底色与配方，差别只在最小高度与
 * `field-sizing-content`（随内容增高）。两者必须看起来是一家的——同一表单里
 * 单行和多行长得不一样是最容易被察觉的不一致。
 */

import * as React from "react";
import { cn } from "../../../utils/cn";
import {
  controlPadding,
  controlMobileValue,
  controlValue,
  interactive,
  invalid,
} from "../../../styles/recipes";

export interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  readonly size?: "sm" | "default" | "lg" | "md";
  readonly appearance?: "default" | "plain";
}

export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  function Textarea(
    { className, size = "default", appearance = "default", ...props },
    ref,
  ) {
    return (
      <textarea
        ref={ref}
        data-slot="textarea"
        data-size={size}
        className={cn(
          "flex field-sizing-content min-w-0 w-full rounded-md border border-control-border hover:not-disabled:not-focus-within:not-aria-invalid:border-stroke-emphasis py-xs",
          {
            sm: "min-h-16",
            default: "min-h-20",
            lg: "min-h-24",
            md: "min-h-20",
          }[size],
          appearance === "default"
            ? "bg-transparent shadow-raised dark:bg-input/30"
            : "bg-transparent dark:bg-transparent shadow-none",
          controlPadding[size],
          controlValue[size],
          controlMobileValue[size],
          "max-md:leading-tight text-foreground placeholder:text-muted-foreground",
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

Textarea.displayName = "Textarea";
