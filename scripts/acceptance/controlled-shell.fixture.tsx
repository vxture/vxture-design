/**
 * AF03 controlled shell consumer; sample state only, no platform identity or network.
 * @package @vxture/design-preview
 * @layer Presentation
 * @category Acceptance
 * @author AI-Generated
 * @date 2026-12-01
 */
import { useState } from "react";
import { createRoot } from "react-dom/client";
import {
  ControlledThemeProvider,
  ShellBrand,
  ShellIconGroup,
  ShellIconButton,
  ShellAgentButton,
  ShellSidebarNav,
  ShellSearchField,
  ShellSearchResults,
  ShellScrollFeedback,
  ShellPreferencePanel,
  ShellDock,
  ContentWidthProvider,
  Popover,
  PopoverTrigger,
  ShellPanelContent,
  ShellPanelRow,
  ShellScopePanel,
  ShellPanelHeader,
  ShellScopeButton,
  ShellLegalFooter,
  type ThemeContextValue,
} from "@vxture/design-system";

function Consumer() {
  const [density, setDensity] =
      useState<ThemeContextValue["density"]>("default"),
    [fontSize, setFontSize] =
      useState<ThemeContextValue["fontSize"]>("default");
  const [closed, setClosed] = useState<readonly string[]>([]),
    [namespace, setNamespace] = useState("a"),
    [query, setQuery] = useState(""),
    [atEnd, setAtEnd] = useState(false),
    [count, setCount] = useState(0);
  const [locale, setLocale] = useState("en-US");
  const [mode, setMode] = useState<"system" | "light" | "dark">("system");
  const value: ThemeContextValue = {
    theme: mode === "dark" ? "dark" : "light",
    mode,
    density,
    fontSize,
    setDensity,
    setFontSize,
    setMode,
    toggle: () => setMode(mode === "dark" ? "light" : "dark"),
    setTheme: (next) => setMode(next === "dark" ? "dark" : "light"),
  };
  const sections = [
    {
      id: "stable",
      title: locale === "ja-JP" ? "Group translated" : "Group",
      items: [{ href: "#overview", label: "Overview", icon: "home" as const }],
    },
  ];
  return (
    <ControlledThemeProvider value={value}>
      <ContentWidthProvider value="default" onValueChange={() => {}}>
        <header className="flex min-w-0 items-center gap-md p-md">
          <ShellBrand
            truncate
            label="A long reusable brand name"
            labelClassName="text-heading-1"
            logoSrc="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='32' height='32'%3E%3Ccircle cx='16' cy='16' r='15' fill='blue'/%3E%3C/svg%3E"
            className="max-w-media-3xl"
          />
          <ShellIconGroup label="Actions" spacing="actions">
            <ShellIconButton icon="help" label="Help" />
            <ShellIconButton icon="settings" label="Settings" />
          </ShellIconGroup>
          <ShellAgentButton
            label="Assistant"
            onClick={() => setCount((c) => c + 1)}
          />
        </header>
        <div className="px-md">
          <Popover>
            <PopoverTrigger
              render={
                <ShellScopeButton
                  ariaLabel="Current scope"
                  label="Ruyin Studio"
                  labelTooltip="如影智能科技有限公司"
                  contextLabel="default workspace"
                />
              }
            />
            <ShellPanelContent aria-label="Current scope">
              <ShellPanelHeader
                lead="logo"
                title="Ruyin Studio"
                titleTooltip="如影智能科技有限公司"
                titleAside="组织"
                metaRows={[{ key: "workspace", content: "default workspace" }]}
              />
              <ShellPanelRow label="First resource" value="10" />
              <ShellPanelRow label="Second resource" value="20" />
              <ShellScopePanel
                placement="adjacent"
                ariaLabel="Choose scope"
                trigger={
                  <ShellPanelRow label="Switch scope" onClick={() => {}} />
                }
                groups={[
                  {
                    key: "organization",
                    title: "Ruyin Studio",
                    titleTooltip: "如影智能科技有限公司",
                    options: [{ key: "default", label: "default workspace" }],
                  },
                ]}
                value="default"
              />
            </ShellPanelContent>
          </Popover>
        </div>
        <main className="flex min-w-0 flex-wrap gap-md p-md">
          <div className="hidden w-sidebar-expanded md:block">
            <ShellSidebarNav
              sections={sections}
              collapsed={false}
              onToggleCollapsed={() => {}}
              isActive={() => false}
              storageKeyPrefix={namespace}
              closedGroupIds={closed}
              onClosedGroupIdsChange={setClosed}
            />
          </div>
          <section className="flex min-w-0 flex-1 basis-full flex-col gap-md md:basis-0">
            <ShellPreferencePanel
              locale={locale}
              locales={["en-US", "ja-JP", "zh-CN"]}
              theme={mode}
              density={density}
              fontSize={fontSize}
              contentWidth="default"
              showContentWidth
              onContentWidthChange={() => {}}
              onLocaleChange={setLocale}
              onThemeChange={setMode}
              onDensityChange={setDensity}
              onFontSizeChange={setFontSize}
            />
            <ShellSearchField
              label="Find"
              closeLabel="Close search"
              value={query}
              onChange={setQuery}
              onClose={() => setQuery("")}
              onSubmit={() => setCount((c) => c + 1)}
            />
            <ShellSearchResults
              title="Results"
              items={query ? [{ id: "one", label: query }] : []}
              onSelect={() => setCount((c) => c + 1)}
            />
            <ShellIconButton
              icon="check"
              label="Toggle bottom"
              onClick={() => setAtEnd((v) => !v)}
            />
            <ShellIconButton
              icon="list"
              label="Switch namespace"
              onClick={() => {
                setNamespace((v) => (v === "a" ? "b" : "a"));
                setClosed([]);
              }}
            />
            <output data-count>{count}</output>
          </section>
          <ShellDock presentation="surface" width="fill" className="basis-full">
            Controlled dock content
          </ShellDock>
        </main>
        <ShellLegalFooter copyright="Sample host" links={[]} />
        <ShellScrollFeedback
          visible
          atEnd={atEnd}
          endLabel="End of page"
          scrollLabel="Scroll down"
          onScroll={() => setCount((c) => c + 1)}
        />
      </ContentWidthProvider>
    </ControlledThemeProvider>
  );
}
createRoot(document.getElementById("root")!).render(<Consumer />);
