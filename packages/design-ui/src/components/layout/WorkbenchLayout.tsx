"use client";
import * as React from "react";
import { createPortal } from "react-dom";
import { ScrollArea } from "../base/display/ScrollArea";
import { cn } from "../../utils/cn";
import { ShellContentRegion } from "./ShellLayout";
import { SegmentedControl } from "../base/form/SegmentedControl";
/** Persistent inspector with a fixed header; the shell owns its page-level dock. */
export function WorkbenchLayout({
  main,
  inspector,
  mainLabel,
  inspectorLabel,
  inspectorTarget,
  className,
  variant = "default",
  mainHeader,
  panelWidth = "narrow",
  switchLabel,
  renderMainRegion,
}: Readonly<{
  main: React.ReactNode;
  inspector: React.ReactNode;
  mainLabel: string;
  inspectorLabel: string;
  className?: string;
  /** Canvas keeps the supplied panel chrome and gives both regions their own full-height scroll. */
  variant?: "default" | "canvas";
  mainHeader?: React.ReactNode;
  panelWidth?: "narrow" | "wide";
  switchLabel?: string;
  /** Compose both regions with the host's shared page container, never separate insets. */
  renderMainRegion?: (
    children: React.ReactNode,
    region: "header" | "body",
  ) => React.ReactNode;
  /** Undefined: standalone layout. Null: wait for the shell dock to mount. */
  inspectorTarget?: HTMLElement | null | undefined;
}>) {
  if (variant === "canvas")
    return (
      <CanvasWorkbench
        main={main}
        inspector={inspector}
        mainLabel={mainLabel}
        inspectorLabel={inspectorLabel}
        mainHeader={mainHeader}
        panelWidth={panelWidth}
        switchLabel={switchLabel}
        className={className}
        renderMainRegion={renderMainRegion}
      />
    );
  const panel = (
    <aside
      aria-label={inspectorLabel}
      className="flex h-full min-h-0 min-w-0 flex-col"
    >
      <header className="flex h-header-lg shrink-0 items-center border-b border-border px-lg max-sm:px-md">
        <h2 className="text-title-sm">{inspectorLabel}</h2>
      </header>
      <ScrollArea
        scrollbarAppearance="hint"
        className="min-h-0 flex-1"
        tabIndex={0}
        aria-label={inspectorLabel}
      >
        <ShellContentRegion>{inspector}</ShellContentRegion>
      </ScrollArea>
    </aside>
  );
  const standalone = inspectorTarget === undefined;
  // Keep the main subtree mounted when the shell changes dock mode on resize.
  return (
    <div
      className={cn(
        standalone
          ? "grid min-h-0 grid-cols-1 gap-lg lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]"
          : "min-w-0",
        className,
      )}
    >
      <ScrollArea
        role="region"
        aria-label={mainLabel}
        tabIndex={0}
        scrollbarAppearance="hint"
        className={cn(
          "min-w-0",
          standalone && "h-[68dvh] rounded-md border border-border bg-card",
        )}
      >
        <ShellContentRegion inset={standalone ? "content" : "none"}>
          {main}
        </ShellContentRegion>
      </ScrollArea>
      {standalone ? (
        <div className="h-[68dvh] min-w-0 rounded-md border border-border bg-card">
          {panel}
        </div>
      ) : (
        inspectorTarget && createPortal(panel, inspectorTarget)
      )}
    </div>
  );
}

function CanvasWorkbench({
  main,
  inspector,
  mainLabel,
  inspectorLabel,
  mainHeader,
  panelWidth,
  switchLabel,
  className,
  renderMainRegion,
}: Readonly<{
  main: React.ReactNode;
  inspector: React.ReactNode;
  mainLabel: string;
  inspectorLabel: string;
  mainHeader?: React.ReactNode;
  panelWidth: "narrow" | "wide";
  switchLabel?: string | undefined;
  className?: string | undefined;
  renderMainRegion?:
    | ((
        children: React.ReactNode,
        region: "header" | "body",
      ) => React.ReactNode)
    | undefined;
}>) {
  const [pane, setPane] = React.useState<"main" | "inspector">("inspector");
  return (
    <div
      data-slot="canvas-workbench"
      className={cn(
        "flex h-full w-full min-h-0 min-w-0 flex-1 flex-col overflow-hidden bg-card",
        className,
      )}
    >
      <div className="shrink-0 border-b border-stroke-subtle p-sm lg:hidden">
        <SegmentedControl
          value={pane}
          onChange={setPane}
          fill
          ariaLabel={switchLabel ?? mainLabel}
          items={[
            { value: "main", label: mainLabel, icon: "squares-four" },
            { value: "inspector", label: inspectorLabel, icon: "chat-circle" },
          ]}
        />
      </div>
      <div className="flex min-h-0 min-w-0 flex-1">
        <section
          aria-label={mainLabel}
          data-slot="canvas-workbench-main"
          className={cn(
            "vx-page-viewport min-h-0 min-w-0 flex-1 flex-col bg-linear-to-br from-primary/5 via-card to-info/5",
            pane === "main" ? "flex" : "hidden lg:flex",
          )}
        >
          {mainHeader && (
            <div className="shrink-0">
              {renderMainRegion
                ? renderMainRegion(mainHeader, "header")
                : mainHeader}
            </div>
          )}
          <ScrollArea
            aria-label={mainLabel}
            tabIndex={0}
            scrollbarAppearance="hint"
            className="min-h-0 flex-1"
          >
            {renderMainRegion ? (
              renderMainRegion(main, "body")
            ) : (
              <ShellContentRegion safeBottom>{main}</ShellContentRegion>
            )}
          </ScrollArea>
        </section>
        <aside
          aria-label={inspectorLabel}
          data-slot="canvas-workbench-panel"
          data-width={panelWidth}
          className={cn(
            "min-h-0 min-w-0 w-full shrink-0 flex-col bg-card lg:border-l lg:border-stroke-subtle transition-[width] duration-base ease-standard motion-reduce:transition-none",
            panelWidth === "wide" ? "lg:w-panel-lg" : "lg:w-panel-sm",
            pane === "inspector" ? "flex" : "hidden lg:flex",
          )}
        >
          {inspector}
        </aside>
      </div>
    </div>
  );
}
