/**
 * Header search entry and modal search surface. Hosts own retrieval and destinations.
 * @package @vxture/design-system
 * @layer Presentation
 * @category Components - Shell
 */
import { useEffect, useRef, useState, type ReactNode } from "react";
import { useShellPanelControl, type ShellPanelControl } from "./panel-control";
import {
  Button,
  Command,
  CommandInput,
  CommandEmpty,
  CommandGroup,
  CommandItem,
  CommandList,
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  Icon,
  Kbd,
  Spinner,
  cn,
} from "@vxture/design-ui";
import type { IconName } from "@vxture/design-ui";

export interface ShellSearchItem {
  key: string;
  label: string;
  /** 副行：邮箱、编号、路径……由调用方决定放什么。 */
  description?: string | undefined;
  icon?: IconName | undefined;
  /** 右端补充信息（金额、状态、时间）。 */
  meta?: ReactNode | undefined;
  onSelect: () => void;
}

export interface ShellSearchGroup {
  key: string;
  heading: string;
  items: ReadonlyArray<ShellSearchItem>;
}

export interface ShellSearchLabels {
  /** 输入框占位文案，同时作为它的无障碍名。 */
  placeholder?: string;
  /** 无结果时的文案。 */
  empty?: string;
  /** 正在检索时的提示。 */
  loading?: string;
  /** 结果面板的无障碍名。 */
  resultsLabel?: string;
  /** Heading for host-supplied suggestions before a query is entered. */
  suggestions?: string;
}

export interface ShellSearchBoxProps extends ShellPanelControl {
  /** 受控查询串。调用方据此本地过滤 / 发起请求。 */
  query: string;
  onQueryChange: (query: string) => void;
  groups: ReadonlyArray<ShellSearchGroup>;
  /** Host-owned recent destinations or common entries, displayed for an empty query. */
  initialGroups?: ReadonlyArray<ShellSearchGroup>;
  /** 远端结果仍在路上——面板顶部显示转圈，不清空已有分组。 */
  loading?: boolean | undefined;
  labels?: ShellSearchLabels | undefined;
  /**
   * 聚焦输入框的快捷键字母（配 ⌘/Ctrl），默认 "k"。传 null 关闭绑定——嵌在
   * 已有全局快捷键体系里的产品可以自己接管。
   */
  shortcutKey?: string | null | undefined;
  className?: string | undefined;
}

const DEFAULT_LABELS: Required<ShellSearchLabels> = {
  placeholder: "Search...",
  empty: "No matching results",
  loading: "Searching",
  resultsLabel: "Global search",
  suggestions: "Common destinations",
};

function useModifierLabel(): string {
  const [isMac, setIsMac] = useState(false);
  useEffect(() => {
    setIsMac(
      /mac|iphone|ipad|ipod/i.test(navigator.platform || navigator.userAgent),
    );
  }, []);
  return isMac ? "⌘" : "Ctrl";
}

export function ShellSearchBox({
  query,
  onQueryChange,
  groups,
  initialGroups = [],
  loading = false,
  labels,
  shortcutKey = "k",
  className,
  ...control
}: ShellSearchBoxProps) {
  const [open, setOpen] = useShellPanelControl(control);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const modifier = useModifierLabel();
  const text = { ...DEFAULT_LABELS, ...labels };
  const hasQuery = Boolean(query.trim());
  const visibleGroups = hasQuery ? groups : initialGroups;
  const hasResults = visibleGroups.some((group) => group.items.length > 0);
  const changeOpen = (next: boolean) => {
    setOpen(next);
    if (!next) {
      onQueryChange("");
      requestAnimationFrame(() => triggerRef.current?.focus());
    }
  };
  useEffect(() => {
    if (!shortcutKey) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (
        event.key.toLowerCase() !== shortcutKey.toLowerCase() ||
        (!event.metaKey && !event.ctrlKey)
      )
        return;
      event.preventDefault();
      changeOpen(true);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [shortcutKey, control.open, control.onOpenChange]);

  return (
    <>
      <Button
        ref={triggerRef}
        variant="ghost"
        aria-label={text.resultsLabel}
        aria-haspopup="dialog"
        aria-expanded={open}
        onClick={() => changeOpen(true)}
        className={cn(
          "h-control-md w-media-3xl max-w-full justify-start gap-xs bg-muted/60 px-sm text-muted-foreground hover:bg-accent",
          className,
        )}
      >
        <Icon name="search" size="sm" />
        <span className="min-w-0 flex-1 truncate text-left">
          {text.placeholder}
        </span>
        {shortcutKey ? (
          <Kbd className="shrink-0">
            {modifier}
            <span aria-hidden="true"> + </span>
            {shortcutKey.toUpperCase()}
          </Kbd>
        ) : null}
      </Button>
      <Dialog open={open} onOpenChange={changeOpen}>
        <DialogContent
          position="top-center"
          initialFocus={true}
          finalFocus={triggerRef}
          className="top-[calc(var(--spacing-icon-2xl)+var(--spacing-icon-lg))] overflow-hidden p-0 gap-0 [&>button]:right-xs [&>button]:top-0"
        >
          <DialogHeader className="sr-only">
            <DialogTitle>{text.resultsLabel}</DialogTitle>
            <DialogDescription>{text.placeholder}</DialogDescription>
          </DialogHeader>
          <Command shouldFilter={false}>
            <CommandInput
              value={query}
              onValueChange={onQueryChange}
              placeholder={text.placeholder}
              aria-label={text.placeholder}
              className="pr-xl"
            />
            <CommandList className="max-h-[min(60dvh,calc(100dvh-var(--spacing-icon-2xl)*4))]">
              {hasQuery && loading ? (
                <div
                  role="status"
                  className="flex items-center gap-xs px-md py-md text-body-small text-muted-foreground"
                >
                  <Spinner />
                  {text.loading}
                </div>
              ) : null}
              {hasQuery && !loading && !hasResults ? (
                <CommandEmpty>
                  {text.empty} · “{query.trim()}”
                </CommandEmpty>
              ) : null}
              {!hasQuery && !hasResults ? (
                <div className="px-md py-lg text-body text-muted-foreground">
                  {text.placeholder}
                </div>
              ) : null}
              {visibleGroups.map((group) =>
                group.items.length ? (
                  <CommandGroup
                    key={group.key}
                    heading={group.heading || text.suggestions}
                  >
                    {group.items.map((item) => (
                      <CommandItem
                        key={item.key}
                        value={`${group.key}:${item.key}`}
                        className="gap-sm"
                        onSelect={() => {
                          changeOpen(false);
                          item.onSelect();
                        }}
                      >
                        <Icon
                          name={item.icon ?? "search"}
                          size="sm"
                          className="shrink-0"
                        />
                        <span className="flex min-w-0 flex-1 flex-col gap-0">
                          <span className="truncate text-body">
                            {item.label}
                          </span>
                          {item.description ? (
                            <span className="truncate text-body-small text-muted-foreground">
                              {item.description}
                            </span>
                          ) : null}
                        </span>
                        {item.meta ? (
                          <span className="shrink-0 text-body-small text-muted-foreground">
                            {item.meta}
                          </span>
                        ) : null}
                      </CommandItem>
                    ))}
                  </CommandGroup>
                ) : null,
              )}
            </CommandList>
            <div className="flex items-center justify-between border-t border-border px-md py-sm text-body-small text-muted-foreground">
              <span>
                ↑ ↓ <span aria-hidden="true">·</span> Enter
              </span>
              <Kbd>Esc</Kbd>
            </div>
          </Command>
        </DialogContent>
      </Dialog>
    </>
  );
}
