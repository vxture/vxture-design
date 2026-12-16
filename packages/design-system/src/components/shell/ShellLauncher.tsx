/**
 * Grouped destination launcher. Hosts own navigation, grouping and metric labels.
 * @package @vxture/design-system
 * @layer Presentation
 * @category Components - Shell
 */
import { type ElementType } from "react";
import { useShellPanelControl, type ShellPanelControl } from "./panel-control";
import { Icon, Popover, PopoverTrigger, cn } from "@vxture/design-ui";
import type { IconName } from "@vxture/design-ui";
import { HotFire } from "./HotFire";
import { ShellIconButton } from "./ShellChrome";
import { ShellPanelContent, ShellPanelRow } from "./ShellPanel";

export interface ShellLauncherTag {
  key: string;
  label: string;
  tone?: "neutral" | "brand" | "info" | "success" | "warning" | "danger";
  icon?: IconName;
  hot?: boolean;
}
export interface ShellLauncherItem {
  key: string;
  icon: IconName;
  label: string;
  description?: string;
  active?: boolean;
  href?: string;
  external?: boolean;
  disabled?: boolean;
  tags?: ReadonlyArray<ShellLauncherTag>;
}
export interface ShellLauncherGroup {
  key: string;
  label: string;
  items: ReadonlyArray<ShellLauncherItem>;
}
export interface ShellLauncherProps extends ShellPanelControl {
  /** Ungrouped destinations appear in the top quick-access row. */
  items?: ReadonlyArray<ShellLauncherItem>;
  groups?: ReadonlyArray<ShellLauncherGroup>;
  onSelect?: (key: string) => void;
  linkComponent?: ElementType;
  buttonLabel?: string;
  panelLabel?: string;
  align?: "start" | "end";
  className?: string;
}
export function ShellLauncher({
  items = [],
  groups = [],
  onSelect,
  linkComponent,
  buttonLabel = "Sections",
  panelLabel = "Select a section",
  align = "start",
  className,
  ...control
}: ShellLauncherProps) {
  const [open, setOpen] = useShellPanelControl(control);
  const columns = Math.max(1, groups.length, items.length);
  const tracks = { gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` };
  const tagTone = {
    neutral: "text-muted-foreground",
    brand: "text-primary-text",
    info: "text-info-text",
    success: "text-success-text",
    warning: "text-warning-text",
    danger: "text-destructive-text",
  };
  const row = (item: ShellLauncherItem) => (
    <ShellPanelRow
      key={item.key}
      icon={item.icon}
      label={
        <span className="flex min-w-0 items-center gap-xs">
          <span className="truncate">{item.label}</span>
          {item.tags?.length ? (
            <span className="inline-flex shrink-0 items-center gap-2xs text-body-small font-normal tabular-nums">
              {item.tags.map((tag) => (
                <span
                  key={tag.key}
                  className={cn(
                    "inline-flex items-center gap-2xs",
                    tagTone[tag.tone ?? "brand"],
                  )}
                >
                  {tag.label}
                  {tag.hot ? <HotFire /> : null}
                  {tag.icon ? (
                    <Icon name={tag.icon} size="xs" weight="regular" />
                  ) : null}
                </span>
              ))}
            </span>
          ) : null}
        </span>
      }
      description={item.description}
      active={item.active}
      disabled={item.disabled}
      href={item.href}
      linkComponent={linkComponent}
      newTab={item.external}
      onClick={() => {
        setOpen(false);
        onSelect?.(item.key);
      }}
      chevron={false}
      trailingIcon={item.external ? "external-link" : undefined}
    />
  );
  return (
    <div className={cn("inline-flex", className)}>
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger
          render={
            <ShellIconButton
              icon="app-grid"
              label={buttonLabel}
              active={open}
            />
          }
        />
        <ShellPanelContent
          align={align}
          aria-label={panelLabel}
          style={{
            width: `calc(${columns} * (var(--spacing-media-3xl) + var(--space-lg)) + var(--space-lg))`,
          }}
          className="max-w-[calc(100vw-var(--space-lg)*2)] bg-gradient-to-b from-gradient-card-from to-gradient-card-to"
        >
          {items.length ? (
            <div
              data-slot="launcher-shortcuts"
              style={tracks}
              className="grid divide-x divide-dashed divide-stroke-subtle"
            >
              {items.map((item) => (
                <div key={item.key} className="min-w-0 px-xs">
                  {row(item)}
                </div>
              ))}
            </div>
          ) : null}
          {items.length && groups.length ? (
            <div className="border-t border-dashed border-stroke-subtle" />
          ) : null}
          {groups.length ? (
            <div
              data-slot="launcher-groups"
              style={tracks}
              className="grid divide-x divide-dashed divide-stroke-subtle"
            >
              {groups.map((group) => (
                <section key={group.key} className="min-w-0 px-xs">
                  <h3 className="mb-md px-sm text-body-small font-normal text-muted-foreground">
                    {group.label}
                  </h3>
                  <div className="flex flex-col gap-md">
                    {group.items.map(row)}
                  </div>
                </section>
              ))}
            </div>
          ) : null}
        </ShellPanelContent>
      </Popover>
    </div>
  );
}
