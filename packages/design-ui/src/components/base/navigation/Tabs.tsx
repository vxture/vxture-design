/**
 * tabs.tsx - Tabs 组件
 * @package @vxture/design-ui
 *
 * @copyright Vxture Team
 * @layer Presentation
 * @category Components - Navigation
 */

import * as React from "react";
import { Tabs as TabsPrimitive } from "@base-ui/react/tabs";
import type { DSBaseProps } from "../../../utils/base-ui";
import { cn } from "../../../utils/cn";
import {
  controlContent,
  controlHeight,
  controlPadding,
  type ControlSize,
  iconInset,
  inlineIconBase,
  interactive,
} from "../../../styles/recipes";

export interface TabsProps extends DSBaseProps<
  React.ComponentPropsWithoutRef<typeof TabsPrimitive.Root>
> {}

export interface TabsListProps extends DSBaseProps<
  React.ComponentPropsWithoutRef<typeof TabsPrimitive.List>
> {
  readonly size?: ControlSize;
}

export interface TabsTriggerProps extends DSBaseProps<
  React.ComponentPropsWithoutRef<typeof TabsPrimitive.Tab>
> {}

export interface TabsContentProps extends DSBaseProps<
  React.ComponentPropsWithoutRef<typeof TabsPrimitive.Panel>
> {}

const Tabs = TabsPrimitive.Root;
const TabsSizeContext = React.createContext<ControlSize>("default");

const TabsList = React.forwardRef<HTMLDivElement, TabsListProps>(
  function TabsList({ className, size = "default", ...props }, ref) {
    return (
      <TabsSizeContext.Provider value={size}>
        <TabsPrimitive.List
          ref={ref}
          data-slot="tabs-list"
          data-size={size}
          className={cn(
            controlHeight[size],
            controlContent[size],
            "inline-flex items-center justify-center rounded-lg bg-accent p-(--border-width-thin) text-muted-foreground",
            className,
          )}
          {...props}
        />
      </TabsSizeContext.Provider>
    );
  },
);

const TabsTrigger = React.forwardRef<HTMLButtonElement, TabsTriggerProps>(
  function TabsTrigger({ className, ...props }, ref) {
    const size = React.useContext(TabsSizeContext);
    return (
      <TabsPrimitive.Tab
        ref={ref}
        className={cn(
          cn(
            "relative inline-flex flex-1 items-center justify-center gap-xs whitespace-nowrap",
            "h-full rounded-md border border-transparent",
            controlPadding[size],
            controlContent[size],
            inlineIconBase,
            interactive,
            iconInset,
            // 未选中的标签压到 60% 而不是换成 muted-foreground：同一组标签里
            // 选中与未选中应当是同一种颜色的深浅，换个色号会读成两类东西。
            "text-muted-foreground hover:text-foreground",
            "data-active:bg-card data-active:text-foreground data-active:shadow-raised",
          ),
          className,
        )}
        {...props}
      />
    );
  },
);

const TabsContent = React.forwardRef<HTMLDivElement, TabsContentProps>(
  function TabsContent({ className, ...props }, ref) {
    return (
      <TabsPrimitive.Panel
        ref={ref}
        className={cn(
          "mt-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
          className,
        )}
        {...props}
      />
    );
  },
);

TabsList.displayName = "TabsList";
TabsTrigger.displayName = "TabsTrigger";
TabsContent.displayName = "TabsContent";

export { Tabs, TabsList, TabsTrigger, TabsContent };
