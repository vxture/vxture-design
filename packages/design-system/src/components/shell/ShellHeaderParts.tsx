/**
 * ShellHeaderParts.tsx - 页面顶栏（ShellHeader）左侧的标识类零件。
 * @package @vxture/design-system
 * @layer Presentation
 * @category Components - Shell
 *
 * 对应 Figma 的 Header 四种页面（owner 2026-09-25，09-26 重排）：官网 Header_website
 * （2226:10298）、租户工作台 Header_console_tenant（682:2224）、平台管理工作台
 * Header_console_workforce（682:2225）、单产品 Header_product（682:2226）。四种 header
 * **不做成四个写死的组件**——都是 `ShellHeader` 三个槽位里拼零件，区别只在放
 * 哪些零件（见 03-patterns-guide 的「页面 Header 四种视角」与 preview 示例）。
 *
 * 本文件只收 header 左侧**此前没有对应件**的四样：
 * - `ShellHeaderMark`：平台标识，32px 版位里放 24px 图形
 * - `ShellHeaderTitle`：品牌字体的标题（vxture.ai / Workspace Console），
 *   可带一枚徽标（管理员视角）
 * - `ShellHeaderDivider`：20px 高的竖线，分隔「平台」与「范围 / 产品 / 域」
 * - `ShellHeaderDomain`：平台管理视角的当前域名（弱化辅助正文）
 * - `ShellProductTitle`：单产品视角的产品标题组（标识 + 名称 + 类型 + 等级）
 *
 * 其余零件沿用既有：九宫格 `ShellLauncher`、范围 `ShellScopeButton`、侧栏开关
 * `ShellIconButton icon="sidebar"`、右侧 `ShellSearchBox` / `ShellAgentButton` /
 * `ShellToolbox` / `ShellUserMenu`。
 *
 * 与业务无关：名称、徽标文案、链接全部由调用方给。
 */

import type { ReactNode } from "react";
import { StatusBadge, cn } from "@vxture/design-ui";
import { HeaderSuperscript } from "./HeaderSuperscript";
import { HeaderBrandMark, HeaderBrandWordmark } from "./HeaderBrandVisuals";

export interface ShellHeaderMarkProps {
  /** 标识图片地址（平台品牌母本由产品侧引入）。 */
  src: string;
  /** 替代文本。纯装饰时留空（旁边通常就是品牌名）。 */
  alt?: string | undefined;
  /** 给了就是回首页的链接。 */
  href?: string | undefined;
  className?: string | undefined;
}

/** 平台标识：32px 版位（与九宫格、侧栏开关同列高）里放 24px 图形。 */
export function ShellHeaderMark({
  src,
  alt = "",
  href,
  className,
}: ShellHeaderMarkProps) {
  const img = <HeaderBrandMark src={src} alt={alt} className="size-icon-lg" />;
  const box = cn(
    "inline-flex size-icon-xl shrink-0 items-center justify-center",
    className,
  );
  return href ? (
    <a href={href} className={cn(box, "rounded-md")} data-slot="header-mark">
      {img}
    </a>
  ) : (
    <span className={box} data-slot="header-mark">
      {img}
    </span>
  );
}

/** Identifies the operations plane in both the entry and workbench headers. */
export function ShellAdminBadge({
  children = "ADMIN",
}: Readonly<{ children?: string }> = {}) {
  return (
    <HeaderSuperscript>
      <StatusBadge
        data-header-domain-badge="operations"
        size="sm"
        tone="warning"
        icon={false}
        className="mt-2xs"
      >
        {children}
      </StatusBadge>
    </HeaderSuperscript>
  );
}

export interface ShellHeaderTitleProps {
  children: ReactNode;
  /**
   * 标题后的一枚徽标。平台管理工作台用它标出**管理员视角**——同一套外壳下，
   * 管理台与租户工作台一眼要分得开。传入文字使用统一的运营管理域标签。
   */
  badge?: ReactNode;
  className?: string | undefined;
}

/** @deprecated Prefer ShellPlatformBrand with ShellAdminBadge for a platform header. */
export function ShellHeaderTitle({
  children,
  badge,
  className,
}: ShellHeaderTitleProps) {
  return (
    <span
      data-slot="header-title"
      className={cn("flex min-w-0 items-center gap-xs", className)}
    >
      <HeaderBrandWordmark className="truncate text-primary-text">
        {children}
      </HeaderBrandWordmark>
      {badge ? (
        typeof badge === "string" ? (
          <ShellAdminBadge>{badge}</ShellAdminBadge>
        ) : (
          <HeaderSuperscript>{badge}</HeaderSuperscript>
        )
      ) : null}
    </span>
  );
}

/** 20px 高的竖线：分隔「平台」与其后的范围 / 产品 / 域。 */
export function ShellHeaderDivider({
  className,
}: {
  className?: string | undefined;
}) {
  return (
    <span
      role="separator"
      aria-orientation="vertical"
      data-slot="header-divider"
      className={cn("h-icon-md w-px shrink-0 bg-border", className)}
    />
  );
}

/**
 * 当前域名。弱化色（`content-tertiary`）：它说明「你在哪」，不是要点的东西。
 * 域身份由 header 负责，侧栏不再重复（见 ShellSidebarNav 的 domainName）。
 */
export function ShellHeaderDomain({
  children,
  className,
}: {
  children: ReactNode;
  className?: string | undefined;
}) {
  return (
    <span
      data-slot="header-domain"
      className={cn(
        "min-w-0 truncate font-sans text-body-small text-muted-foreground",
        className,
      )}
    >
      {children}
    </span>
  );
}

export interface ShellProductTitleProps {
  /** 产品标识图片（24px）。可省略。 */
  logoSrc?: string | undefined;
  logoAlt?: string | undefined;
  /** 产品名（品牌字体）。 */
  name: ReactNode;
  /** 产品类型（正文字体、弱化色），如「数据平台」。 */
  type?: ReactNode;
  /**
   * 等级徽标，如 `<StatusBadge tone="brand" size="sm">Pro</StatusBadge>`。用
   * `size="sm"` 保持徽标与字标的视觉层次。
   */
  tier?: ReactNode;
  className?: string | undefined;
}

/** @deprecated Use ShellProductBrand for linked product headers. This unlinked layout remains available to existing consumers. */
export function ShellProductTitle({
  logoSrc,
  logoAlt = "",
  name,
  type,
  tier,
  className,
}: ShellProductTitleProps) {
  return (
    <span
      data-slot="header-product"
      className={cn("flex min-w-0 items-center gap-xs", className)}
    >
      {logoSrc ? <HeaderBrandMark src={logoSrc} alt={logoAlt} /> : null}
      <HeaderBrandWordmark className="truncate text-foreground">
        {name}
      </HeaderBrandWordmark>
      {type ? (
        <span className="truncate font-sans text-body-small text-muted-foreground">
          {type}
        </span>
      ) : null}
      {tier ? <HeaderSuperscript>{tier}</HeaderSuperscript> : null}
    </span>
  );
}
