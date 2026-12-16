/**
 * Accordion.tsx - 手风琴。
 * @package @vxture/design-ui
 *
 * @copyright Vxture Team
 * @layer Presentation
 * @category Components - Display
 *
 * 结构照 shadcn 官方 Accordion，取值换成 T2 语义类。条目分隔线走
 * `hairline.field`——线型语义里虚线管"分行 / 分字段"，手风琴的条目是行。
 *
 * 一处刻意省略：上游的展开 / 收起高度动画依赖 tailwind 配置里自定义的
 * `accordion-down/up` keyframes（读 `--radix-accordion-content-height`）。
 * 本仓样式层没有注册这对 keyframes，写上类名只会静默哑火（守卫也会报），
 * 故内容区不做高度动画，箭头旋转仍保留过渡。
 */

import * as React from "react";
import { Accordion as AccordionPrimitive } from "@base-ui/react/accordion";
import type { DSBaseProps } from "../../../utils/base-ui";
import { cn } from "../../../utils/cn";
import { Icon } from "../../../icons";
import { hairline, interactive } from "../../../styles/recipes";

export type AccordionProps = DSBaseProps<
  React.ComponentPropsWithoutRef<typeof AccordionPrimitive.Root>
>;

export interface AccordionItemProps extends DSBaseProps<
  React.ComponentPropsWithoutRef<typeof AccordionPrimitive.Item>
> {}

export interface AccordionTriggerProps extends DSBaseProps<
  React.ComponentPropsWithoutRef<typeof AccordionPrimitive.Trigger>
> {
  /** Independent controls before the trailing expand indicator. Never nested in the trigger. */
  readonly actions?: React.ReactNode;
}

export interface AccordionContentProps extends DSBaseProps<
  React.ComponentPropsWithoutRef<typeof AccordionPrimitive.Panel>
> {}

const Accordion = AccordionPrimitive.Root;

const AccordionItem = React.forwardRef<HTMLDivElement, AccordionItemProps>(
  function AccordionItem({ className, ...props }, ref) {
    return (
      <AccordionPrimitive.Item
        ref={ref}
        className={cn("border-b last:border-b-0", hairline.field, className)}
        {...props}
      />
    );
  },
);

const AccordionTrigger = React.forwardRef<
  HTMLButtonElement,
  AccordionTriggerProps
>(function AccordionTrigger({ className, children, actions, ...props }, ref) {
  return (
    <div
      className={cn(
        "grid min-w-0 flex-1 items-center gap-x-md",
        actions
          ? "grid-cols-[minmax(0,1fr)_auto_auto]"
          : "grid-cols-[minmax(0,1fr)_auto]",
      )}
    >
      <AccordionPrimitive.Header className="col-span-full row-start-1 grid grid-cols-subgrid">
        <AccordionPrimitive.Trigger
          ref={ref}
          className={cn(
            "group col-span-full grid grid-cols-subgrid items-center gap-x-md rounded-sm py-md",
            "text-left text-label-lg",
            interactive,
            "hover:[&_[data-slot=accordion-title]]:text-primary-text",
            className,
          )}
          {...props}
        >
          <span className="col-start-1 min-w-0">
            {typeof children === "string" || typeof children === "number" ? (
              <span data-slot="accordion-title">{children}</span>
            ) : (
              children
            )}
          </span>
          <Icon
            name="chevron-down"
            size={16}
            aria-hidden="true"
            className={cn(
              "col-start-[-2] shrink-0 text-muted-foreground",
              "transition-transform duration-fast ease-standard",
              // Base UI exposes the open state through data-open.
              "group-data-open:rotate-180",
            )}
          />
        </AccordionPrimitive.Trigger>
      </AccordionPrimitive.Header>
      {actions && (
        <div className="relative z-10 col-start-2 row-start-1 flex items-center gap-md">
          {actions}
        </div>
      )}
    </div>
  );
});

const AccordionContent = React.forwardRef<
  HTMLDivElement,
  AccordionContentProps
>(function AccordionContent({ className, children, ...props }, ref) {
  return (
    <AccordionPrimitive.Panel
      ref={ref}
      className="overflow-hidden text-body-default"
      {...props}
    >
      <div className={cn("pb-md", className)}>{children}</div>
    </AccordionPrimitive.Panel>
  );
});

AccordionItem.displayName = "AccordionItem";
AccordionTrigger.displayName = "AccordionTrigger";
AccordionContent.displayName = "AccordionContent";

export { Accordion, AccordionItem, AccordionTrigger, AccordionContent };
