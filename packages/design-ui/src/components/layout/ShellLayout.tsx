/**
 * ShellLayout.tsx - 应用外壳的视口级布局（header 容器 / 侧栏外壳 / 顶层组合）。
 * @package @vxture/design-ui
 * @layer Presentation
 * @category Components - Layout
 *
 * 零 context、零额外依赖，纯结构组件——按 01-usage.md §4 的分工判据，这类
 * 组件属于 design-ui，不进 design-system 伞包（伞包自持只留需要 React context
 * 或额外依赖的例外，`@vxture/design-system` 的 `ShellChrome` 因为需要额外依赖
 * 才留在那边，本文件没有这个依赖）。
 *
 * 与 `@vxture/design-system` 的 `ShellChrome.tsx` 部件族互补：那边是"外壳里
 * 装什么"（品牌/主题/用户菜单/…），这里是"外壳怎么摆"（尺寸、层级、显隐状态
 * 机）。两者都不带业务语义——导航内容、dock 插槽里放什么（AI 助手、帮助面板、
 * 任何东西）全部由产品侧决定，本文件不认识、也不应该认识"助手"这个概念，只
 * 提供布局结构。
 *
 * 三个组件对应三层职责，产品侧可以整体用 ShellViewport，也可以只挑 ShellHeader
 * 或 ShellSidebarFrame 单独组装：
 * - ShellHeader：顶栏容器，只管三个插槽（leading/center/trailing）与高度/材质
 *   Card is elevated; background shares the page paint with a subtle rule.
 *   Products select the public surface recipe instead of overriding CSS.
 * - ShellSidebarFrame：侧栏外壳，只管宽度状态机（expanded/collapsed/hidden），
 *   不渲染任何导航数据——hidden 态直接不渲染 children（条件卸载，不是宽度归零），
 *   对应"隐藏态=专注模式，不加载不消耗资源"的产品决策。
 * - ShellViewport：顶层视口组合，focusMode=true 时 header 与 sidebar 整体不渲染，
 *   只剩 dock 插槽接管全视口——触发它的可以是任何东西（某个面板请求全屏、
 *   某种沉浸式视图），产品侧决定何时置位，本组件只负责按位切换区域。
 */

import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { cn } from "../../utils/cn";

export type ShellHeaderHeight = "sm" | "md" | "lg" | "xl";

/**
 * Full workspace chrome spans the viewport. Centered public chrome caps usable
 * width at 1536px plus safety gutters, wider than the default 1440px body.
 */
export type ShellHeaderLayout = "full" | "centered";

/**
 * Material: card retains an elevated surface. Background shares the page paint,
 * separated by a subtle rule without a shadow. Transparent has neither.
 */
export type ShellHeaderSurface =
  "card" | "background" | "ambient" | "transparent";

export interface ShellHeaderProps {
  leading?: ReactNode;
  center?: ReactNode;
  trailing?: ReactNode;
  /**
   * 中槽内容的横向对齐。默认 `center`（居中，如全局搜索作为视觉焦点）；
   * `end` 让它靠向右侧工具区（把 header 读成"标识在左、工具在右"两极，
   * 中槽内容归到右极）。
   */
  centerAlign?: "center" | "end" | undefined;
  /**
   * 高度档。缺省 `md`（48px）：三种工作台（租户 / 平台管理 / 单产品）都用它；
   * 官网用 `xl`（64px）——官网顶栏是页面门面，工作台顶栏要把纵向空间让给内容
   * （Figma Header_console / Header_product 48px、Header_website 64px，
   * owner 2026-09-26）。
   */
  height?: ShellHeaderHeight;
  /** 见 `ShellHeaderLayout`。缺省 `full`，与加这个参数之前一致。 */
  layout?: ShellHeaderLayout | undefined;
  /** 见 `ShellHeaderSurface`。缺省 `card`，与加这个参数之前一致。 */
  surface?: ShellHeaderSurface | undefined;
  className?: string | undefined;
}

const HEADER_SURFACE_CLASS: Record<ShellHeaderSurface, string> = {
  card: "relative z-10 border-b border-border bg-card shadow-sticky",
  background:
    "relative z-10 border-b border-stroke-subtle bg-background shadow-none",
  ambient:
    "relative z-10 border-b border-stroke-subtle bg-transparent shadow-none",
  transparent: "bg-transparent shadow-none border-0",
};

const HEADER_HEIGHT_CLASS: Record<ShellHeaderHeight, string> = {
  sm: "h-header-sm",
  md: "h-header-md",
  lg: "h-header-lg",
  xl: "h-header-xl",
};

export function ShellHeader({
  leading,
  center,
  trailing,
  centerAlign = "center",
  height = "md",
  layout = "full",
  surface = "card",
  className,
}: ShellHeaderProps) {
  // Header slot spacing is shared across portals and independent of content density.
  const slots = (
    <>
      <div
        data-slot="shell-header-leading"
        className="flex min-w-0 items-center gap-(--spacing-icon-sm) max-sm:shrink-0"
      >
        {leading}
      </div>
      {center ? (
        <div
          className={cn(
            "hidden min-w-0 flex-1 items-center gap-(--spacing-icon-sm) sm:flex",
            centerAlign === "end" ? "justify-end" : "justify-center",
          )}
        >
          {center}
        </div>
      ) : null}
      <div className="flex shrink-0 items-center gap-(--spacing-icon-sm)">
        {trailing}
      </div>
    </>
  );
  const row = "flex items-center justify-between gap-(--spacing-icon-sm)";
  return (
    <header
      data-slot="shell-header"
      data-layout={layout}
      data-surface={surface}
      className={cn(
        "shrink-0",
        HEADER_SURFACE_CLASS[surface],
        HEADER_HEIGHT_CLASS[height],
        layout === "full" && [
          row,
          "px-lg max-sm:px-md [.density-comfortable_&]:px-[calc(var(--vx-spacing)*6)] [.density-comfortable_&]:max-sm:px-[calc(var(--vx-spacing)*4)]",
        ],
        className,
      )}
    >
      {layout === "centered" ? (
        <div
          className={cn(
            row,
            "mx-auto h-full w-full max-w-[calc(var(--container-page-2xl)+var(--vx-spacing)*16)] px-4 sm:px-6 lg:px-8",
          )}
        >
          {slots}
        </div>
      ) : (
        slots
      )}
    </header>
  );
}

/** Standard spacing between independent header action groups. */
export function ShellHeaderActions({
  children,
  className,
}: {
  children: ReactNode;
  className?: string | undefined;
}) {
  return (
    <div
      data-slot="shell-header-actions"
      className={cn(
        "flex shrink-0 items-center gap-(--spacing-icon-sm) max-sm:gap-[calc(var(--vx-spacing)*2)]",
        className,
      )}
    >
      {children}
    </div>
  );
}

export type ShellContentWidth =
  "narrow-lg" | "base-xl" | "wide-2xl" | "ultra-3xl";

export interface ShellContentRegionProps extends ComponentPropsWithoutRef<"div"> {
  /** One inset owner per column. Navigation retains its compact rail geometry. */
  inset?: "content" | "navigation" | "none" | undefined;
  /** Scrollable page ends keep a larger, device-aware inset; columns keep their normal inset. */
  safeBottom?: boolean;
}

/** Shared body spacing for left, center and right shell regions. */
export function ShellContentRegion({
  inset = "content",
  children,
  className,
  safeBottom = false,
  style,
  ...props
}: ShellContentRegionProps) {
  return (
    <div
      {...props}
      data-slot="shell-content-region"
      data-inset={inset}
      data-safe-bottom={safeBottom || undefined}
      style={{
        ...(safeBottom && inset === "content"
          ? {
              paddingBottom:
                "max(var(--spacing-6xl), env(safe-area-inset-bottom, 0px))",
            }
          : {}),
        ...style,
      }}
      className={cn(
        "w-full min-w-0",
        inset === "content" && "p-lg max-sm:p-md",
        inset === "navigation" &&
          "px-sidebar-inner pt-sidebar-inner pb-sidebar-safe",
        className,
      )}
    >
      {children}
    </div>
  );
}

const CONTENT_WIDTH_CLASS: Record<ShellContentWidth, string> = {
  "narrow-lg": "max-w-content-narrow-lg",
  "base-xl": "max-w-content-base-xl",
  "wide-2xl": "max-w-content-wide-2xl",
  "ultra-3xl": "max-w-content-ultra-3xl",
};

export interface ShellPageContainerProps {
  children: ReactNode;
  /** 内容最大行宽档。默认 `wide-2xl`（数据密集型面板）。 */
  width?: ShellContentWidth | undefined;
  /** User centers share responsive portal gutters; other workspaces retain fluid insets. */
  layout?: "workspace" | "user-center" | undefined;
  className?: string | undefined;
}

/**
 * 内容区容器：居中、封顶行宽、四周流体留白。
 *
 * 留白走 `--space-page-inset`（clamp，随视口连续变化，且上下界随密度轴走），
 * 不是固定档——页面四周是全屏最大的一块留白，用断点切档会在拖窗口时阵变
 * 一两次，正好最显眼。底部单独放大到 `pb-6xl`：内容滚到底时最后一行不该贴
 * 着视口下沿，需要一段安全区。
 *
 * 单独成件而不是让每个门户各写一串类：这几样合起来就是"页面内容区长什么样"
 * 的定义，散在各门户的外壳文件里必然漂移——迁移前 console 是遗留 CSS 的
 * `.content-inner`（1480px + 自己的一组 clamp），opera 是组件里手写的
 * `max-w-content-wide-2xl p-xl`（1536px + 固定 32px），两个门户的内容区宽度
 * 与呼吸感对不上，就是这么来的。
 */
export function ShellPageContainer({
  children,
  width = "wide-2xl",
  layout = "workspace",
  className,
}: ShellPageContainerProps) {
  return (
    <div
      className={cn(
        "mx-auto flex w-full flex-col",
        CONTENT_WIDTH_CLASS[width],
        layout === "user-center"
          ? "px-4 sm:px-6 lg:px-8 pt-page-inset pb-6xl"
          : "px-page-inset pt-page-inset pb-6xl",
        className,
      )}
    >
      {children}
    </div>
  );
}

export type ShellSidebarMode = "expanded" | "collapsed" | "hidden";

export interface ShellSidebarFrameProps {
  mode: ShellSidebarMode;
  children: ReactNode;
  className?: string | undefined;
}

/**
 * 侧栏外壳：只管宽度状态机与显隐，不知道自己装的是什么导航。hidden 态不渲染
 * children——不是 CSS 宽度归零，是真正的条件卸载，满足"不加载不消耗资源"。
 */
export function ShellSidebarFrame({
  mode,
  children,
  className,
}: ShellSidebarFrameProps) {
  if (mode === "hidden") return null;

  return (
    <div
      data-slot="shell-sidebar-frame"
      className={cn(
        "flex shrink-0 flex-col",
        "transition-[width] duration-slow ease-standard motion-reduce:transition-none max-sm:transition-none will-change-[width]",
        mode === "collapsed"
          ? "w-sidebar-collapsed max-sm:w-sidebar-rail"
          : "w-sidebar-expanded",
        className,
      )}
    >
      {children}
    </div>
  );
}

export interface ShellViewportProps {
  header: ReactNode;
  /** Stationary footer outside the content scroll region. */
  footer?: ReactNode;
  surface?: "workspace" | "user-center" | undefined;
  sidebar: ReactNode;
  sidebarMode: ShellSidebarMode;
  /**
   * true 时 header 与 sidebar 整体不渲染，`dock` 接管全视口，`children` 也不
   * 渲染。产品侧决定什么状态触发这个值——本组件不关心原因，只按位切换。
   */
  focusMode?: boolean | undefined;
  /**
   * 与 content 同一行渲染的停靠插槽，内容完全由产品侧决定（可以是任何面板，
   * 不是特指某种功能）；`focusMode=true` 时它是视口里唯一渲染的东西。
   */
  dock?: ReactNode;
  children: ReactNode;
  className?: string | undefined;
}

export function ShellViewport({
  header,
  footer,
  surface = "workspace",
  sidebar,
  sidebarMode,
  focusMode = false,
  dock,
  children,
  className,
}: ShellViewportProps) {
  if (focusMode) {
    // 全屏接管：dock 是视口里唯一渲染的东西，header/sidebar/content 都不挂载。
    return (
      <div
        className={cn(
          "flex h-dvh flex-col text-foreground",
          surface === "user-center" ? "vx-shell-user-center" : "bg-background",
          className,
        )}
      >
        {dock}
      </div>
    );
  }

  return (
    <div
      className={cn(
        "flex h-dvh flex-col text-foreground",
        surface === "user-center" ? "vx-shell-user-center" : "bg-background",
        className,
      )}
    >
      {header}

      <div className="flex min-h-0 flex-1">
        <ShellSidebarFrame mode={sidebarMode}>{sidebar}</ShellSidebarFrame>

        <main className="min-w-0 flex-1 overflow-x-hidden overflow-y-auto">
          {children}
        </main>

        {dock}
      </div>
      {footer}
    </div>
  );
}

/** Legal destinations and localized names; policy ownership stays with consumers. */
export interface ShellFooterLegal {
  copyright: { href: string; label: string; owner: string; year: number };
  /** @deprecated Brand policy links are no longer displayed in legal footers. */
  brand?: { href: string; label: string } | undefined;
  /** Omit for compact tenant-user footers. */
  cookies?: { href: string; label: string } | undefined;
  terms: { href: string; label: string };
  privacy: { href: string; label: string };
  navigationLabel: string;
  filingsLabel?: string | undefined;
  filings?: readonly { text: string; link: string }[] | undefined;
}

export interface ShellFooterLink {
  readonly href: string;
  readonly label: ReactNode;
  /** Open in a new tab with opener protection. */
  readonly external?: boolean;
}

function FooterLinks({
  links,
  label,
  className,
  compact = false,
}: {
  links: readonly ShellFooterLink[];
  label?: string | undefined;
  className?: string | undefined;
  compact?: boolean;
}) {
  return (
    <nav
      aria-label={label}
      className={cn(
        "flex max-w-full flex-wrap items-center gap-x-md gap-y-2xs",
        className,
      )}
    >
      {links.map(({ href, label, external }) => (
        <a
          key={href}
          href={href}
          target={external ? "_blank" : undefined}
          rel={external ? "noopener noreferrer" : undefined}
          className={cn(
            "inline-flex items-center rounded-sm hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
            compact && "min-h-icon-xl",
          )}
        >
          {label}
        </a>
      ))}
    </nav>
  );
}

/** Keep copyright as plain text and right-align both wrapping navigation groups. */
function FooterLegalContent({ legal }: { legal: ShellFooterLegal }) {
  const policies = [
    ...(legal.cookies ? [legal.cookies] : []),
    legal.terms,
    legal.privacy,
    legal.copyright,
  ].map(({ href, label }) => ({ href, label, external: true }));
  return (
    <>
      <span className="inline-flex min-h-icon-xl shrink-0 items-center">
        © {legal.copyright.year} {legal.copyright.owner}
      </span>
      <div className="ml-auto flex max-w-full flex-wrap items-center justify-end gap-x-6 gap-y-1">
        <FooterLinks
          links={policies}
          label={legal.navigationLabel}
          compact
          className="justify-end whitespace-nowrap gap-x-4 gap-y-1"
        />
        {!!legal.filings?.length && (
          <FooterLinks
            links={legal.filings.map(({ text, link }) => ({
              href: link,
              label: text,
              external: true,
            }))}
            label={legal.filingsLabel}
            compact
            className="justify-end break-words gap-x-4 gap-y-1"
          />
        )}
      </div>
    </>
  );
}

/** Shared legal footer geometry for public portals and tenant user centers. */
export function ShellFooter({
  children,
  legal,
  copyright,
  links,
  legalLabel,
  layout = "full",
  className,
  innerClassName,
  linksClassName,
}: {
  children?: ReactNode;
  legal?: ShellFooterLegal | undefined;
  copyright?: ReactNode;
  links?: readonly ShellFooterLink[] | undefined;
  legalLabel?: string | undefined;
  layout?: ShellHeaderLayout | undefined;
  className?: string | undefined;
  innerClassName?: string | undefined;
  linksClassName?: string | undefined;
}) {
  return (
    <footer
      data-slot="shell-footer"
      className={cn("shrink-0 bg-transparent text-muted-foreground", className)}
    >
      <div
        className={cn(
          "flex min-h-12 w-full flex-wrap items-center justify-between gap-x-4 gap-y-1 py-2 text-body-small",
          !legal && "max-sm:justify-center",
          layout === "centered"
            ? "mx-auto max-w-page-2xl px-4 sm:px-6 lg:px-8"
            : "px-lg max-sm:px-md [.density-comfortable_&]:px-[calc(var(--vx-spacing)*6)] [.density-comfortable_&]:max-sm:px-[calc(var(--vx-spacing)*4)]",
          innerClassName,
        )}
      >
        {legal ? (
          <FooterLegalContent legal={legal} />
        ) : links || copyright != null ? (
          <>
            {copyright != null && <span>{copyright}</span>}
            {links && (
              <FooterLinks
                links={links}
                label={legalLabel ?? "Legal links"}
                className={linksClassName}
              />
            )}
          </>
        ) : (
          children
        )}
      </div>
    </footer>
  );
}
