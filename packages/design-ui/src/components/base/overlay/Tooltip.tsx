/**
 * Tooltip.tsx - 提示气泡。
 * @package @vxture/design-ui
 *
 * @copyright Vxture Team
 * @layer Presentation
 * @category Components - Floating
 *
 * 结构照 shadcn 官方 Tooltip，取值换成 DS 的 T2 语义类。`variant` 三档是 DS 既有的
 * 公开 API（shadcn 无此变体），此处保留并改由 cva 承载，不新增档位。
 */

import * as React from "react";
import { Tooltip as TooltipPrimitive } from "@base-ui/react/tooltip";
import type { DSBaseProps } from "../../../utils/base-ui";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../../../utils/cn";
import { overlayMotion, panel } from "../../../styles/recipes";

export interface TooltipProps extends DSBaseProps<
  React.ComponentPropsWithoutRef<typeof TooltipPrimitive.Root>
> {}

export interface TooltipTriggerProps extends DSBaseProps<
  React.ComponentPropsWithoutRef<typeof TooltipPrimitive.Trigger>
> {}

export interface TooltipProviderProps extends DSBaseProps<
  React.ComponentPropsWithoutRef<typeof TooltipPrimitive.Provider>
> {}

/**
 * 视觉高度取 `shadow-overlay` 而非更高档：tooltip 叠放最高（`z-tooltip`），
 * 但阴影应当轻——它小而短暂，重阴影只显笨重。两条阶梯不可互相推导，
 * 见 packages/design-system/docs/04-tokens-contract.md §7–8。
 */
const tooltipVariants = cva(
  cn(
    "z-tooltip w-fit max-w-content-narrow-lg overflow-hidden rounded-md px-sm py-2xs text-body-small",
    overlayMotion,
  ),
  {
    variants: {
      variant: {
        // 默认反相：提示是转瞬即逝的旁注，不是一块内容表面。反相把它和页面
        // 明确分开，也省掉一圈描边。Material / Fluent / Carbon 同此。
        default: "bg-surface-inverse text-content-on-inverse",
        // 需要贴合页面表面时用（例如提示里还嵌了可读内容）。
        surface: cn("shadow-overlay", panel.base, panel.popover),
        soft: "bg-popover/90 text-muted-foreground shadow-overlay backdrop-blur-md",
      },
    },
    defaultVariants: { variant: "default" },
  },
);

/**
 * 变体的**运行时数组**，类型由它推导（同 Button.types 的写法）。
 * 预览面要遍历全部档位时引这里，不再手抄。
 */
export const TOOLTIP_VARIANTS = ["default", "surface", "soft"] as const;

export type TooltipContentVariant = (typeof TOOLTIP_VARIANTS)[number];

/** cva 的变体键必须与数组一致——两处各写一份必然漂移，此处编译期对账。 */
type Equal<A, B> =
  (<T>() => T extends A ? 1 : 2) extends <T>() => T extends B ? 1 : 2
    ? true
    : false;
type Expect<T extends true> = T;

export type _TooltipVariantKeysMatch = Expect<
  Equal<
    NonNullable<VariantProps<typeof tooltipVariants>["variant"]>,
    TooltipContentVariant
  >
>;

export interface TooltipContentProps
  extends
    DSBaseProps<React.ComponentPropsWithoutRef<typeof TooltipPrimitive.Popup>>,
    VariantProps<typeof tooltipVariants> {
  side?: TooltipPrimitive.Positioner.Props["side"];
  sideOffset?: TooltipPrimitive.Positioner.Props["sideOffset"];
  align?: TooltipPrimitive.Positioner.Props["align"];
  alignOffset?: TooltipPrimitive.Positioner.Props["alignOffset"];
}

const TooltipProvider = TooltipPrimitive.Provider;
const TooltipDescriptionContext = React.createContext<string | undefined>(
  undefined,
);
function Tooltip(props: TooltipProps) {
  const descriptionId = React.useId();
  return (
    <TooltipDescriptionContext.Provider value={descriptionId}>
      <TooltipPrimitive.Root {...props} />
    </TooltipDescriptionContext.Provider>
  );
}
const TooltipTrigger = React.forwardRef<HTMLButtonElement, TooltipTriggerProps>(
  function TooltipTrigger(props, ref) {
    const descriptionId = React.useContext(TooltipDescriptionContext);
    const describedBy =
      [props["aria-describedby"], descriptionId].filter(Boolean).join(" ") ||
      undefined;
    return (
      <TooltipPrimitive.Trigger
        {...props}
        ref={ref}
        aria-describedby={describedBy}
      />
    );
  },
);

const TooltipContent = React.forwardRef<HTMLDivElement, TooltipContentProps>(
  function TooltipContent(
    {
      className,
      side = "top",
      sideOffset = 4,
      align = "center",
      alignOffset,
      variant,
      ...props
    },
    ref,
  ) {
    const descriptionId = React.useContext(TooltipDescriptionContext);
    return (
      <TooltipPrimitive.Portal keepMounted>
        <TooltipPrimitive.Positioner
          side={side}
          sideOffset={sideOffset}
          align={align}
          alignOffset={alignOffset}
          className="isolate z-tooltip"
        >
          <TooltipPrimitive.Popup
            ref={ref}
            id={descriptionId}
            role="tooltip"
            className={cn(tooltipVariants({ variant }), className)}
            {...props}
          />
        </TooltipPrimitive.Positioner>
      </TooltipPrimitive.Portal>
    );
  },
);

TooltipContent.displayName = "TooltipContent";

export { Tooltip, TooltipTrigger, TooltipContent, TooltipProvider };
