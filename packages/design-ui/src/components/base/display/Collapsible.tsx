/**
 * Collapsible.tsx - 折叠区。
 * @package @vxture/design-ui
 *
 * @copyright Vxture Team
 * @layer Presentation
 * @category Components - Display
 *
 * 结构照 shadcn 官方 Collapsible：上游本就不带任何样式——它只提供"展开 / 收起"
 * 的状态与无障碍语义，外观完全由调用方决定。与 Accordion 的分工：Accordion 管
 * 一组互斥 / 并列的条目并自带条目样式，Collapsible 只管一块内容的开合。
 */

import * as React from "react";
import { Collapsible as CollapsiblePrimitive } from "@base-ui/react/collapsible";
import type { DSBaseProps } from "../../../utils/base-ui";

export type CollapsibleProps = DSBaseProps<
  React.ComponentPropsWithoutRef<typeof CollapsiblePrimitive.Root>
>;

export interface CollapsibleTriggerProps extends DSBaseProps<
  React.ComponentPropsWithoutRef<typeof CollapsiblePrimitive.Trigger>
> {}

export interface CollapsibleContentProps extends DSBaseProps<
  React.ComponentPropsWithoutRef<typeof CollapsiblePrimitive.Panel>
> {}

const Collapsible = CollapsiblePrimitive.Root;

const CollapsibleTrigger = CollapsiblePrimitive.Trigger;

const CollapsibleContent = CollapsiblePrimitive.Panel;

export { Collapsible, CollapsibleTrigger, CollapsibleContent };
