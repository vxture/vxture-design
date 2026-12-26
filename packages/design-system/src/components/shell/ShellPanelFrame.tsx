import * as React from "react";
import {
  cn,
  Button,
  Icon,
  Popover,
  PopoverTrigger,
  PopoverContent,
} from "@vxture/design-ui";

/** Single-row panel heading. The host supplies identity, mode and real actions. */
export function ShellPanelToolbar({
  title,
  lead,
  titleAside,
  actions,
  level = 2,
  variant = "panel",
  overflowLabel,
  className,
  ...props
}: Omit<React.HTMLAttributes<HTMLElement>, "title"> & {
  readonly title: React.ReactNode;
  readonly lead?: React.ReactNode;
  readonly titleAside?: React.ReactNode;
  readonly actions?: React.ReactNode;
  readonly level?: 1 | 2 | 3;
  readonly variant?: "panel" | "workspace" | "conversation";
  /** Keep title-adjacent settings visible when secondary actions no longer fit. */
  readonly overflowLabel?: string;
}) {
  const Heading = level === 1 ? "h1" : level === 3 ? "h3" : "h2";
  const root = React.useRef<HTMLElement>(null),
    needed = React.useRef(0);
  const [compact, setCompact] = React.useState(false),
    [open, setOpen] = React.useState(false);
  React.useEffect(() => {
    const node = root.current;
    if (!node || !overflowLabel) return;
    const measure = () => {
      const width = node.getBoundingClientRect().width;
      if (!width) return;
      if (!compact) {
        const style = getComputedStyle(node),
          children = [...node.children] as HTMLElement[];
        needed.current =
          children.reduce(
            (sum, child) =>
              sum +
              (child.classList.contains("vx-panel-toolbar-aside") ||
              child.classList.contains("vx-panel-toolbar-actions")
                ? child.scrollWidth
                : child.getBoundingClientRect().width),
            0,
          ) +
          (parseFloat(style.paddingLeft) || 0) +
          (parseFloat(style.paddingRight) || 0) +
          (parseFloat(style.columnGap) || 0) * Math.max(0, children.length - 1);
      }
      setCompact(width < needed.current);
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(node);
    return () => observer.disconnect();
  }, [actions, title, titleAside, overflowLabel, compact]);
  React.useEffect(() => {
    if (!compact) setOpen(false);
  }, [compact]);
  return (
    <header
      {...props}
      ref={root}
      data-slot="shell-panel-toolbar"
      data-variant={variant}
      className={cn("vx-panel-toolbar", className)}
    >
      {lead && <span className="shrink-0 flex items-center">{lead}</span>}
      <Heading
        className={cn(
          "min-w-0 truncate",
          variant === "conversation"
            ? "text-body-default font-medium"
            : "text-title-default",
        )}
      >
        {title}
      </Heading>
      {titleAside && <div className="vx-panel-toolbar-aside">{titleAside}</div>}
      <div className="vx-panel-toolbar-actions">
        {compact && overflowLabel ? (
          <Popover open={open} onOpenChange={setOpen}>
            <PopoverTrigger
              render={
                <Button
                  variant="ghost"
                  size="icon-default"
                  aria-label={overflowLabel}
                >
                  <Icon name="more-vertical" size="sm" />
                </Button>
              }
            />
            <PopoverContent align="end" width="sm" aria-label={overflowLabel}>
              <div
                className="flex flex-wrap items-center gap-2xs"
                onKeyDown={(event) => {
                  if (event.key === "Escape") setOpen(false);
                }}
                onClick={(event) => {
                  if (!(event.target as Element).closest("[aria-haspopup]"))
                    setOpen(false);
                }}
              >
                {actions}
              </div>
            </PopoverContent>
          </Popover>
        ) : (
          actions
        )}
      </div>
    </header>
  );
}

/** Context stays on one line; long labels truncate before the trailing controls. */
export function ShellPanelContext({
  children,
  lead,
  actions,
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement> & {
  readonly lead?: React.ReactNode;
  readonly actions?: React.ReactNode;
}) {
  return (
    <div
      {...props}
      data-slot="shell-panel-context"
      className={cn("vx-panel-context", className)}
    >
      {lead && <span className="shrink-0 flex items-center">{lead}</span>}
      <span className="text-body-small min-w-0 flex-1 truncate">
        {children}
      </span>
      {actions && <div className="vx-panel-context-actions">{actions}</div>}
    </div>
  );
}

/** Geometry stays mounted while closing. Inert takes effect before the transition. */
export function ShellPanelDock({
  open,
  width = "sm",
  children,
  className,
  ...props
}: React.HTMLAttributes<HTMLElement> & {
  readonly open: boolean;
  readonly width?: "sm" | "lg" | "full";
}) {
  return (
    <aside
      {...props}
      data-slot="shell-panel-dock"
      data-open={open}
      data-panel-width={width}
      aria-hidden={!open}
      inert={!open}
      className={cn("vx-panel-dock", className)}
    >
      <div className="vx-panel-dock-inner">{children}</div>
    </aside>
  );
}
