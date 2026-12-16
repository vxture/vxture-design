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
  readonly appearance?: "default" | "brand" | "workspace";
}

export interface TabsTriggerProps extends DSBaseProps<
  React.ComponentPropsWithoutRef<typeof TabsPrimitive.Tab>
> {}

export interface TabsContentProps extends DSBaseProps<
  React.ComponentPropsWithoutRef<typeof TabsPrimitive.Panel>
> {}

const Tabs = TabsPrimitive.Root;
const TabsAppearanceContext = React.createContext<
  "default" | "brand" | "workspace"
>("default");
const TabsSizeContext = React.createContext<ControlSize>("default");

const TabsList = React.forwardRef<HTMLDivElement, TabsListProps>(
  function TabsList(
    { className, size = "default", appearance = "default", ...props },
    ref,
  ) {
    return (
      <TabsSizeContext.Provider value={size}>
        <TabsAppearanceContext.Provider value={appearance}>
          <TabsPrimitive.List
            ref={ref}
            data-slot="tabs-list"
            data-size={size}
            className={cn(
              controlHeight[size],
              controlContent[size],
              "inline-flex items-center justify-center text-muted-foreground",
              appearance === "workspace"
                ? "max-w-full justify-start gap-0 overflow-x-auto bg-transparent p-0"
                : "rounded-lg bg-accent p-(--border-width-thin)",
              appearance === "brand" &&
                "bg-primary-muted ring-1 ring-primary-border/20",
              className,
            )}
            {...props}
          />
        </TabsAppearanceContext.Provider>
      </TabsSizeContext.Provider>
    );
  },
);

const TabsTrigger = React.forwardRef<HTMLButtonElement, TabsTriggerProps>(
  function TabsTrigger({ className, ...props }, ref) {
    const size = React.useContext(TabsSizeContext);
    const appearance = React.useContext(TabsAppearanceContext);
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
            appearance !== "workspace" &&
              "data-active:bg-card data-active:text-foreground data-active:shadow-raised",
          ),
          appearance === "workspace" &&
            "flex-none rounded-none border-0 border-r border-dashed border-border px-sm font-normal text-muted-foreground last:border-r-0 hover:bg-primary-muted/50 hover:text-primary-text data-active:bg-primary-muted data-active:font-medium data-active:text-primary-text data-active:shadow-none after:pointer-events-none after:absolute after:inset-x-sm after:bottom-0 after:h-(--border-width-thick) after:bg-primary after:content-[''] after:opacity-0 data-active:after:opacity-100",
          appearance === "brand" &&
            "hover:bg-primary-muted-hover hover:text-primary-text data-active:border-primary-border/20 data-active:bg-card data-active:text-primary-text",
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
