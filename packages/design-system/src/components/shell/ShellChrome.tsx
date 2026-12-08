/**
 * ShellChrome.tsx - 门户外壳部件族（品牌、工具按钮、语言/主题/全屏、偏好、用户菜单与用户面板、法务页脚）。
 * @package @vxture/design-system
 * @layer Presentation
 * @category Components - Shell
 *
 * T2 重写（批 O）：原实现整份挂 .vx-shell-* 遗留类名，随 155 个遗留样式文件退役后
 * 完全无样式。重写原则：
 * - **能组合 design-ui 现成组件的不自造**：图标按钮走 `Button`（焦点环 / 禁用态 /
 *   aria-expanded 高亮都在配方层里），浮层走 `Popover`（外点关闭 / Escape / portal /
 *   进出场动效由 Base UI + overlayMotion 提供，替代原先手写的事件监听），下拉走
 *   `NativeSelect`，互斥选项走 `SegmentedControl`，认证标走 `StatusBadge`。
 * - 透明模式（design-system/docs/02-visual-spec.md §3）：外壳部件与底同色，hover 用 `bg-accent`（brand 微染），
 *   不动 border / 阴影 / 位置；分隔用发丝线（实线开区块、虚线分行）。
 * - 品牌标识用 §7 的 .vx-brand-* 组合类——那是仍然在册的品牌基线，不是遗留类。
 * - **公开 API 冻结**：导出名与 props 形状与重写前逐项一致，消费方零改动。
 *   默认 label 用中性占位 "Brand"，真实品牌名由调用方传入（真名不入仓）。
 */

import { useState, type ReactNode } from "react";
import * as React from "react";
import { AgentAvatar } from "./AgentAvatar";
import type { ThemeMode } from "../../theme/theme.types";
import { useOptionalContentWidth } from "../../theme/contentWidth";
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
  AvatarSilhouette,
  Button,
  RadioGroup,
  RadioGroupItem,
  Icon,
  PhoneNumber,
  Popover,
  PopoverContent,
  PopoverTrigger,
  SegmentedControl,
  StatusBadge,
  cn,
  useFullscreen,
} from "@vxture/design-ui";
import type {
  FullscreenMode,
  IconName,
  PhoneNumberProps,
} from "@vxture/design-ui";
import { interactive } from "@vxture/design-ui/styles";
import { shellToolButton, shellToolGroup } from "./toolbox-styles";
import type { Density } from "../../density";
import {
  SHELL_PANEL_HAIRLINE,
  ShellPanelContent,
  ShellPanelControlRow,
  ShellPanelHeader,
  ShellPanelRow,
  ShellPanelSectionTitle,
  ShellPanelSurface,
} from "./ShellPanel";

export type ShellFontSizePreference = "small" | "default" | "large";
export type ShellThemePreference = ThemeMode;

export interface LocaleSelectOption {
  /**
   * Language code. Products own the supported-code list; DS supplies presentation metadata.
   * Full option objects remain available for product display overrides.
   */
  locale: string;
  label?: string | undefined;
  nativeName?: string | undefined;
  flag?: string | undefined;
}

export interface LocaleSelectPanelProps {
  activeLocale: string;
  options?: LocaleSelectOption[];
  locales?: readonly string[] | undefined;
  onSelect: (locale: string) => void;
}

export interface ShellIconButtonProps {
  icon: IconName;
  label: string;
  active?: boolean;
  disabled?: boolean;
  className?: string | undefined;
  activeClassName?: string | undefined;
  iconClassName?: string | undefined;
  children?: ReactNode | undefined;
  onClick?: (() => void) | undefined;
}

export interface ShellBrandProps {
  /** Public truncation contract; consumers must not target private brand nodes. */
  truncate?: boolean;
  href?: string | undefined;
  logoSrc?: string | undefined;
  logoAlt?: string | undefined;
  label?: ReactNode | undefined;
  /**
   * 字标后的子名（产品代号、环境名之类）。渲染成品牌锁定式的第二段，比字标
   * 略小一档、弱化一级色——它是标识的组成部分，不是旁边另起的一行文字。
   */
  tag?: ReactNode | undefined;
  className?: string | undefined;
  logoClassName?: string | undefined;
  labelClassName?: string | undefined;
}

export interface ShellLocaleSwitcherProps {
  /** Globe toolbar button or full-width current-language field. */
  variant?: "icon" | "field" | undefined;
  disabled?: boolean | undefined;
  currentLocale: string;
  options?: LocaleSelectOption[] | undefined;
  locales?: readonly string[] | undefined;
  buttonLabel?: string | undefined;
  panelLabel?: string | undefined;
  align?: "start" | "end" | undefined;
  className?: string | undefined;
  buttonClassName?: string | undefined;
  activeButtonClassName?: string | undefined;
  popoverClassName?: string | undefined;
  onLocaleChange: (locale: string) => void;
}

export interface ShellThemeToggleProps {
  currentTheme?: ShellThemePreference | string | undefined;
  buttonLabel?: string | undefined;
  lightLabel?: string | undefined;
  darkLabel?: string | undefined;
  className?: string | undefined;
  activeClassName?: string | undefined;
  onThemeChange: (theme: "light" | "dark") => void;
}

export interface ShellFullscreenToggleProps {
  targetId: string;
  mode?: FullscreenMode | undefined;
  lockScroll?: boolean | undefined;
  enterLabel?: string | undefined;
  exitLabel?: string | undefined;
  className?: string | undefined;
  activeClassName?: string | undefined;
  getTargetElement?: (() => HTMLElement | null) | undefined;
}

export interface ShellPreferenceLabels {
  title?: ReactNode;
  locale?: ReactNode;
  theme?: ReactNode;
  density?: ReactNode;
  fontSize?: ReactNode;
  contentWidth?: ReactNode;
  contentWidthOptions?: Partial<
    Record<"narrow" | "default" | "wide", ReactNode>
  >;
  themeOptions?: Partial<Record<ShellThemePreference, ReactNode>>;
  densityOptions?: Partial<Record<Density, ReactNode>>;
  fontSizeOptions?: Partial<Record<ShellFontSizePreference, ReactNode>>;
}

export interface ShellPreferencePanelProps {
  locale: string;
  localeOptions?: LocaleSelectOption[] | undefined;
  locales?: readonly string[] | undefined;
  theme: ShellThemePreference;
  density?: Density | undefined;
  fontSize?: ShellFontSizePreference | undefined;
  labels?: ShellPreferenceLabels | undefined;
  showDensity?: boolean | undefined;
  showFontSize?: boolean | undefined;
  className?: string | undefined;
  /** Controlled host preference. DS owns presentation, never pixel caps or persistence. */
  contentWidth?: "narrow" | "default" | "wide" | undefined;
  showContentWidth?: boolean | undefined;
  onContentWidthChange?:
    ((value: "narrow" | "default" | "wide") => void) | undefined;
  onLocaleChange: (locale: string) => void;
  onThemeChange: (theme: ShellThemePreference) => void;
  onDensityChange?: ((density: Density) => void) | undefined;
  onFontSizeChange?: ((fontSize: ShellFontSizePreference) => void) | undefined;
}

export interface ShellUserBadge {
  key: string;
  label: ReactNode;
}

export interface ShellUserStatusTag {
  /** Tag text, e.g. 已认证 / 未认证. */
  label: ReactNode;
  /**
   * 认证与否，决定贴标的**语气**——`success`（自带圆形对勾）对 `neutral`
   * （默认无图标）。
   *
   * 前导图标不在这里另配：有语义的五档由 `StatusBadge` 提供缺省图标；这里曾经
   * 额外画过一个 `check`，于是「已认证」前面并排两个对勾。
   */
  verified?: boolean | undefined;
}

export interface ShellUserMenuUser {
  displayName: string;
  /** Current host-provided scope replaces the tertiary contact line; DS owns no switching request. */
  scope?: {
    label: string;
    /** Ignored in this scope status row; identity references own personalized logos. */
    logoSrc?: string;
    kind?: "organization" | "personal";
    icon?: IconName;
    switchLabel: string;
    onSwitch?: () => void;
    /** Host-composed standard popover trigger; replaces the callback-only button. */
    switchControl?: ReactNode;
  };
  uniqueLine?: string | undefined;
  /** Structured contact data uses the shared phone renderer without consumer styling. */
  phone?: Pick<PhoneNumberProps, "callingCode" | "number"> | undefined;
  avatarSrc?: string | undefined;
  avatarAlt?: string | undefined;
  avatarFallback?: string | undefined;
  meta?: ReactNode | undefined;
  /** Right-aligned auth-status tag shown next to the display name. */
  statusTag?: ShellUserStatusTag | undefined;
  badges?: ShellUserBadge[] | undefined;
}

export interface ShellUserMenuAction {
  key: string;
  label: ReactNode;
  icon?: IconName | undefined;
  disabled?: boolean | undefined;
  /** 危险动作（登出等），行走 destructive 语义色（见 ShellPanelRow.danger）。 */
  danger?: boolean | undefined;
  onClick: () => void | Promise<void>;
}

export interface ShellUserMenuLink {
  key: string;
  label: ReactNode;
  href: string;
  icon?: IconName | undefined;
  /** Open in a new browser tab (adds target=_blank + safe rel). */
  newTab?: boolean | undefined;
}

export interface ShellUserMenuPortalReturn {
  label: ReactNode;
  onReturn: () => void;
  dismissLabel?: string | undefined;
  onDismiss?: (() => void) | undefined;
}

/**
 * 用户面板本体的内容（`ShellUserPanel`）。`ShellUserMenu` 把它原样装进弹层，
 * 所以两者的内容字段是同一份。
 */
export interface ShellUserPanelProps {
  user: ShellUserMenuUser;
  /**
   * 产品自定义段落，插在头部之后、导航链接之前，自带分隔线。用于放本产品才
   * 有的东西（成就槽位、配额摘要、任何 `ShellPanel*` 拼出来的内容）——DS 不
   * 收这些语义，但给它们一个位置，各产品定制的部分才不会各自另起一套排版。
   */
  extras?: ReactNode | undefined;
  settings?: ReactNode | undefined;
  portalReturn?: ShellUserMenuPortalReturn | undefined;
  /** Navigation links rendered as their own divided section (e.g. 个人信息). */
  links?: ShellUserMenuLink[] | undefined;
  actions?: ShellUserMenuAction[] | undefined;
  /**
   * 面板里有一项被选中之后调用：点了链接、点了动作、点了「回到来处」。
   * `ShellUserMenu` 用它收起弹层；单独平铺使用时通常不传。
   *
   * 叉掉「回到来处」提示**不算**选中——「不再显示这条」和「我要走了」是两回事。
   */
  onItemSelect?: (() => void) | undefined;
  /** 单独平铺使用时挂在面板外壳上。 */
  className?: string | undefined;
}

/**
 * 头像按钮 + 弹层。弹层里就是 `ShellUserPanel`，内容字段与它相同；
 * `onItemSelect` 与 `className` 由本件接管（选中即收起、外壳交给弹层）。
 */
export interface ShellUserMenuProps extends Omit<
  ShellUserPanelProps,
  "onItemSelect" | "className"
> {
  openLabel?: string | undefined;
  online?: boolean | undefined;
  triggerClassName?: string | undefined;
  contentClassName?: string | undefined;
  statusClassName?: string | undefined;
  align?: "start" | "center" | "end" | undefined;
  sideOffset?: number | undefined;
}

export interface ShellLegalFooterLink {
  href: string;
  label: ReactNode;
  /**
   * 站外链接:新标签页打开,并带 `rel="noopener noreferrer"`。
   *
   * **可选,缺省 false**——不传时行为与加这个字段之前完全一致(当前窗口跳转),
   * 五个门户共用本件,不能因为新增一个能力就改掉既有链接的去向。
   *
   * 用途是把**离开本站**的链接与站内法律页区分开:备案号指向工信部/公安部的
   * 查询系统,登录页上点它不该把正在登录的人带走(owner 2026-09-20)。
   */
  external?: boolean;
}

export interface ShellLegalFooterProps {
  copyright?: ReactNode | undefined;
  links?: ShellLegalFooterLink[] | undefined;
  legalLabel?: string | undefined;
  className?: string | undefined;
  innerClassName?: string | undefined;
  linksClassName?: string | undefined;
}

/**
 * No implicit support list: products pass locales (preferred) or legacy option objects.
 * Presentation metadata below never enables an unsupported product language.
 */
const DEFAULT_LOCALE_OPTIONS: LocaleSelectOption[] = [];

// Presentation metadata only. Products retain control over supported languages.
const LOCALE_PRESENTATION: Record<string, LocaleSelectOption> = {
  "zh-CN": {
    locale: "zh-CN",
    nativeName: "\u7b80\u4f53\u4e2d\u6587",
    flag: "CN",
  },
  "zh-TW": {
    locale: "zh-TW",
    nativeName: "\u7e41\u9ad4\u4e2d\u6587",
    flag: "TW",
  },
  "en-US": { locale: "en-US", nativeName: "English", flag: "US" },
  "en-GB": { locale: "en-GB", nativeName: "English", flag: "GB" },
  "ja-JP": { locale: "ja-JP", nativeName: "\u65e5\u672c\u8a9e", flag: "JP" },
  "ko-KR": { locale: "ko-KR", nativeName: "\ud55c\uad6d\uc5b4", flag: "KR" },
  "fr-FR": { locale: "fr-FR", nativeName: "Fran\u00e7ais", flag: "FR" },
  "de-DE": { locale: "de-DE", nativeName: "Deutsch", flag: "DE" },
  "es-ES": { locale: "es-ES", nativeName: "Espa\u00f1ol", flag: "ES" },
};
function localeOptionsFor(
  locales: readonly string[] | undefined,
  options: LocaleSelectOption[] | undefined,
): LocaleSelectOption[] {
  if (locales === undefined) return options ?? DEFAULT_LOCALE_OPTIONS;
  return [...new Set(locales)].map((locale) => ({
    ...(LOCALE_PRESENTATION[locale] ?? { locale, nativeName: locale }),
    ...options?.find((option) => option.locale === locale),
    locale,
  }));
}

const THEME_OPTIONS: readonly ShellThemePreference[] = [
  "system",
  "light",
  "dark",
];
const DENSITY_OPTIONS: readonly Density[] = [
  "compact",
  "default",
  "comfortable",
];
const FONT_SIZE_OPTIONS: readonly ShellFontSizePreference[] = [
  "small",
  "default",
  "large",
];

/**
 * 用户菜单内的字段级分隔：发丝线，虚线分行（02-visual-spec.md §3）。取值与
 * `ShellPanelSection` 同一常量——两处若各写各的，用户菜单与产品自拼的面板会
 * 在同一个 header 上出现两种深浅的分隔线。
 */
const HAIRLINE_FIELD = SHELL_PANEL_HAIRLINE;

/** Shared option content keeps field values and menu rows visually identical. */
function LocaleOptionContent({
  option,
  compact = false,
}: {
  option: LocaleSelectOption;
  compact?: boolean;
}) {
  return (
    <>
      {option.flag ? (
        <span className="shrink-0 text-body" aria-hidden="true">
          {option.flag}
        </span>
      ) : null}
      <span className="flex min-w-0 flex-1 flex-col items-start gap-0">
        <span className={compact ? "text-label-small" : "text-label-lg"}>
          {option.nativeName ?? option.label ?? option.locale}
        </span>
        {!compact &&
        option.nativeName &&
        option.label &&
        option.label !== option.nativeName ? (
          <span className="text-body-small text-muted-foreground">
            {option.label}
          </span>
        ) : null}
      </span>
    </>
  );
}

export function LocaleSelectPanel({
  activeLocale,
  options: suppliedOptions,
  locales,
  onSelect,
}: LocaleSelectPanelProps) {
  const options = localeOptionsFor(locales, suppliedOptions);
  return (
    <RadioGroup
      value={activeLocale}
      onValueChange={(next) => {
        if (typeof next === "string") onSelect(next);
      }}
      className="flex flex-col gap-2xs"
    >
      {options.map((option) => {
        const active = option.locale === activeLocale;
        return (
          <RadioGroupItem
            key={option.locale}
            value={option.locale}
            nativeButton
            render={<Button variant={active ? "secondary" : "ghost"} />}
            className="aspect-auto border-transparent rounded-md shadow-none h-auto w-full justify-start gap-sm px-sm py-xs text-left"
          >
            <LocaleOptionContent option={option} />
            {active ? <Icon name="check" size="sm" /> : null}
          </RadioGroupItem>
        );
      })}
    </RadioGroup>
  );
}

export function ShellBrand({
  truncate = false,
  href = "/",
  logoSrc,
  logoAlt = "",
  // 中性占位。真实品牌名由调用方传入——真名不入仓。
  label = "Brand",
  tag,
  className,
  logoClassName,
  labelClassName,
}: ShellBrandProps) {
  return (
    <a
      href={href}
      // §7 品牌标识组合类：仍在册的 DS 基线（brand.css），非遗留类。
      className={cn("vx-brand-lockup", truncate && "min-w-0", className)}
      aria-label={typeof label === "string" ? label : undefined}
    >
      {logoSrc ? (
        <img
          src={logoSrc}
          alt={logoAlt}
          aria-hidden={logoAlt ? undefined : true}
          // 与 .vx-brand-mark 的 --spacing-icon-lg 同值。属性只用于预留版位
          // 防抖动，实际尺寸由 CSS 决定；两处不同步会在图片加载前跳一下。
          width={24}
          height={24}
          className={cn("vx-brand-mark shrink-0", logoClassName)}
          draggable={false}
        />
      ) : null}
      {/* 不挂语义标题类：那是个**完整排版角色**（字族/字号/字重/行高/
          字距五项一起来），只为了收字号却把 .vx-brand-name 的字重 700 压成了
          600，且工具类层压 components 层，压得静默。字号已归到 brand.css 的
          品牌基线里。 */}
      <span
        className={cn(
          "vx-brand-name",
          truncate && "min-w-0 flex-1 truncate",
          labelClassName,
        )}
      >
        {label}
      </span>
      {/* §7 品牌锁定式的第二段，样式见 brand.css 的 .vx-brand-local-name：
          浅底 + 淡描边的贴片。**不再画分隔符**——贴片自己的边框已经把它和字标
          分开了，中间再来个"·"是同一件事说两遍。 */}
      {tag ? <span className="vx-brand-local-name">{tag}</span> : null}
    </a>
  );
}

/**
 * forwardRef 是给 Base UI Trigger（render）用的；同理把未知 props 透传给
 * Button，否则 Popover 注入的 onClick / aria 属性会被丢掉，面板永远打不开。
 */
export const ShellIconButton = React.forwardRef<
  HTMLButtonElement,
  ShellIconButtonProps
>(function ShellIconButton(
  {
    icon,
    label,
    active = false,
    disabled = false,
    className,
    activeClassName,
    iconClassName,
    children,
    onClick,
    ...rest
  },
  ref,
) {
  return (
    <Button
      ref={ref}
      variant="ghost"
      size="icon-default"
      title={label}
      aria-label={label}
      aria-pressed={active || undefined}
      disabled={disabled}
      onClick={onClick}
      className={cn(
        shellToolButton,
        "p-0",
        active && "bg-accent text-foreground",
        active && activeClassName,
        className,
      )}
      {...rest}
    >
      {children ?? (
        <Icon
          name={icon}
          size="md"
          className={cn("size-icon-md", iconClassName)}
        />
      )}
    </Button>
  );
});

ShellIconButton.displayName = "ShellIconButton";

export interface ShellIconGroupProps {
  label: string;
  children: ReactNode;
  className?: string | undefined;
  /** Stable action-group gap, independent of density. */
  spacing?: "default" | "actions";
}

/**
 * 一组 `ShellIconButton` 的容器——admin 生产实测：组内没有真实边框，平时
 * 透明，`:hover`/`:focus-within` 时整组点亮一层 `bg-accent` 的底色，标示
 * "这几个按钮是一组"；单个按钮自己的 active/hover 反馈（`ShellIconButton` 的
 * `bg-accent` 更强一档）继续独立生效，两层叠加。纯 CSS 伪类触发，不是受控
 * active 状态，也不限定组内按钮个数。
 *
 * 圆角跟随子项：容器零内边距贴着子按钮的边框，若用比子按钮更大的圆角（比如
 * `rounded-full`），外框的弧线会切过子按钮方形的角，hover 时出现错位的缺口。
 * `ShellIconButton` 走 `radiusClamp`（`min(--radius-md, 8px)`），容器用同一
 * 量级的 `rounded-lg`（= `--radius`，同为 8px 基准），弧度贴合。
 */
export function ShellIconGroup({
  label,
  children,
  className,
  spacing = "default",
}: ShellIconGroupProps) {
  return (
    <div
      role="group"
      aria-label={label}
      className={cn(
        shellToolGroup,
        spacing === "actions" && "gap-1",
        className,
      )}
    >
      {children}
    </div>
  );
}

export type ShellAgentButtonSize = "sm" | "md" | "lg" | "xl" | "2xl";

const AGENT_BUTTON_PX: Record<ShellAgentButtonSize, number> = {
  sm: 16,
  md: 20,
  lg: 24,
  xl: 32,
  "2xl": 48,
};

/** 与 `size-icon-*` 逐档同值（Icon.tsx 的 sizeClassMap 同一套表），两处改一处必须改另一处。 */
const AGENT_BUTTON_SIZE_CLASS: Record<ShellAgentButtonSize, string> = {
  sm: "size-icon-sm",
  md: "size-icon-md",
  lg: "size-icon-lg",
  xl: "size-icon-xl",
  "2xl": "size-icon-2xl",
};

export interface ShellAgentButtonProps {
  iconSrc?: string;
  staticSrc?: string;
  animatedSrc?: string;
  running?: boolean;
  label: string;
  active?: boolean;
  disabled?: boolean;
  /** 素材视觉尺寸，默认 "xl"（32px）；独立于其余 24px header 控件高度。 */
  size?: ShellAgentButtonSize;
  onClick?: () => void;
  className?: string | undefined;
}

/**
 * header 里的 AI 助手入口——跟 `ShellIconButton` 分开建是因为素材不同：这里
 * Uses the bundled generic AgentAvatar unless legacy iconSrc is supplied.
 * running opts into animation, honoring reduced motion; custom paired sources
 * override artwork. The default image never exceeds its native 32px resolution.
 */
export function ShellAgentButton({
  iconSrc,
  staticSrc,
  animatedSrc,
  running = false,
  label,
  active = false,
  disabled = false,
  size = "xl",
  onClick,
  className,
}: ShellAgentButtonProps) {
  const px = AGENT_BUTTON_PX[size];
  return (
    <button
      type="button"
      title={label}
      aria-label={label}
      aria-pressed={active || undefined}
      disabled={disabled}
      onClick={onClick}
      className={cn(
        interactive,
        "inline-grid shrink-0 place-items-center overflow-hidden rounded-full hover:bg-accent",
        AGENT_BUTTON_SIZE_CLASS[size],
        active && "bg-accent",
        className,
      )}
    >
      {iconSrc ? (
        <img
          src={iconSrc}
          alt=""
          aria-hidden="true"
          width={px}
          height={px}
          className="size-full object-contain"
          draggable={false}
        />
      ) : (
        <AgentAvatar
          size={size === "2xl" ? "xl" : size}
          running={running}
          staticSrc={staticSrc}
          animatedSrc={animatedSrc}
        />
      )}
    </button>
  );
}

export function ShellLocaleSwitcher({
  variant = "icon",
  disabled = false,
  currentLocale,
  options: suppliedOptions,
  locales,
  buttonLabel = "Select language",
  panelLabel = "Language",
  align = "end",
  className,
  buttonClassName,
  activeButtonClassName,
  popoverClassName,
  onLocaleChange,
}: ShellLocaleSwitcherProps) {
  const options = localeOptionsFor(locales, suppliedOptions);
  const [open, setOpen] = useState(false);
  const currentOption = options.find(
    (option) => option.locale === currentLocale,
  ) ?? {
    locale: currentLocale,
  };

  return (
    <div
      className={cn(
        "inline-flex",
        variant === "field" && "w-full min-w-0",
        className,
      )}
    >
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger
          render={
            variant === "field" ? (
              <Button
                variant="outline"
                size="default"
                disabled={disabled}
                aria-label={buttonLabel}
                className={cn(
                  "h-control-md w-full min-w-0 justify-between gap-sm",
                  buttonClassName,
                  open && activeButtonClassName,
                )}
              >
                <LocaleOptionContent option={currentOption} compact />
                <Icon name="chevron-down" size="sm" />
              </Button>
            ) : (
              <ShellIconButton
                icon="globe"
                label={buttonLabel}
                active={open}
                disabled={disabled}
                className={buttonClassName}
                activeClassName={activeButtonClassName}
              />
            )
          }
        />
        <PopoverContent
          align={align}
          sideOffset={8}
          aria-label={panelLabel}
          className={cn(
            "p-xs",
            variant === "field"
              ? "w-(--anchor-width)"
              : "w-auto min-w-media-2xl",
            popoverClassName,
          )}
        >
          <LocaleSelectPanel
            activeLocale={currentLocale}
            options={options}
            onSelect={(locale) => {
              setOpen(false);
              onLocaleChange(locale);
            }}
          />
        </PopoverContent>
      </Popover>
    </div>
  );
}

export function ShellThemeToggle({
  currentTheme = "light",
  buttonLabel,
  lightLabel = "Light mode",
  darkLabel = "Dark mode",
  className,
  activeClassName,
  onThemeChange,
}: ShellThemeToggleProps) {
  const activeTheme = currentTheme === "dark" ? "dark" : "light";
  const nextTheme = activeTheme === "dark" ? "light" : "dark";
  const resolvedLabel =
    buttonLabel ?? (nextTheme === "dark" ? darkLabel : lightLabel);

  return (
    <ShellIconButton
      icon={activeTheme === "dark" ? "sun" : "moon"}
      label={resolvedLabel}
      active={activeTheme === "dark"}
      className={className}
      activeClassName={activeClassName}
      onClick={() => onThemeChange(nextTheme)}
    />
  );
}

export function ShellFullscreenToggle({
  targetId,
  mode = "native",
  lockScroll = false,
  enterLabel = "Enter full screen",
  exitLabel = "Exit full screen",
  className,
  activeClassName,
  getTargetElement,
}: ShellFullscreenToggleProps) {
  const {
    enter,
    exit,
    isFullscreen,
    mode: activeMode,
    targetId: activeTargetId,
  } = useFullscreen();
  const active =
    isFullscreen && activeTargetId === targetId && activeMode === mode;

  return (
    <ShellIconButton
      icon={active ? "minimize" : "maximize"}
      label={active ? exitLabel : enterLabel}
      active={active}
      className={className}
      activeClassName={activeClassName}
      onClick={() => {
        if (active) {
          exit();
          return;
        }

        const target =
          getTargetElement?.() ??
          (typeof document !== "undefined" ? document.documentElement : null);
        if (target) {
          enter(targetId, target, { mode, lockScroll });
        }
      }}
    />
  );
}

export function ShellPreferencePanel({
  locale,
  localeOptions,
  locales,
  theme,
  density = "default",
  fontSize = "default",
  labels,
  showDensity = true,
  showFontSize = true,
  className,
  onLocaleChange,
  onThemeChange,
  onDensityChange,
  onFontSizeChange,
  contentWidth,
  onContentWidthChange,
  showContentWidth = false,
}: ShellPreferencePanelProps) {
  const widthPreference = useOptionalContentWidth();
  const widthValue =
    contentWidth ?? (showContentWidth ? widthPreference?.value : undefined);
  const changeWidth = onContentWidthChange ?? widthPreference?.setValue;
  return (
    // Match the action section: 32px controls with 8px row gaps.
    <div className={cn("flex w-full flex-col gap-xs", className)}>
      {labels?.title ? (
        <ShellPanelSectionTitle>{labels.title}</ShellPanelSectionTitle>
      ) : null}
      <ShellPanelControlRow icon="globe" label={labels?.locale}>
        <ShellLocaleSwitcher
          variant="field"
          currentLocale={locale}
          options={localeOptions}
          locales={locales}
          buttonLabel={
            typeof labels?.locale === "string"
              ? labels.locale
              : "Select language"
          }
          panelLabel={
            typeof labels?.locale === "string" ? labels.locale : "Language"
          }
          onLocaleChange={onLocaleChange}
        />
      </ShellPanelControlRow>

      <ShellPanelControlRow icon="sun" label={labels?.theme}>
        <SegmentedControl
          variant="preference"
          fill
          ariaLabel={
            typeof labels?.theme === "string" ? labels.theme : "Appearance"
          }
          value={theme}
          onChange={onThemeChange}
          items={THEME_OPTIONS.map((option) => ({
            value: option,
            label:
              labels?.themeOptions?.[option] ??
              // "系统"而非"跟随系统"：三档并排等宽，最长的一档决定分段宽度，
              // 多两个字会把另外两档也一起撑开。语义没有损失。
              { system: "System", light: "Light", dark: "Dark" }[option],
          }))}
        />
      </ShellPanelControlRow>

      {showDensity ? (
        <ShellPanelControlRow icon="rows" label={labels?.density}>
          <SegmentedControl
            variant="preference"
            fill
            ariaLabel={
              typeof labels?.density === "string" ? labels.density : "Density"
            }
            value={density}
            onChange={(value) => onDensityChange?.(value)}
            items={DENSITY_OPTIONS.map((option) => ({
              value: option,
              label:
                labels?.densityOptions?.[option] ??
                {
                  compact: "Compact",
                  default: "Default",
                  comfortable: "Comfortable",
                }[option],
            }))}
          />
        </ShellPanelControlRow>
      ) : null}

      {showFontSize ? (
        <ShellPanelControlRow icon="text-t" label={labels?.fontSize}>
          <SegmentedControl
            variant="preference"
            fill
            ariaLabel={
              typeof labels?.fontSize === "string"
                ? labels.fontSize
                : "Font size"
            }
            value={fontSize}
            onChange={(value) => onFontSizeChange?.(value)}
            items={FONT_SIZE_OPTIONS.map((option) => ({
              value: option,
              label:
                labels?.fontSizeOptions?.[option] ??
                { small: "Small", default: "Default", large: "Large" }[option],
            }))}
          />
        </ShellPanelControlRow>
      ) : null}
      {widthValue !== undefined && changeWidth ? (
        <ShellPanelControlRow
          icon="arrows-horizontal"
          label={labels?.contentWidth}
        >
          <SegmentedControl
            variant="preference"
            fill
            value={widthValue}
            onChange={changeWidth}
            ariaLabel={
              typeof labels?.contentWidth === "string"
                ? labels.contentWidth
                : "Content width"
            }
            items={(["narrow", "default", "wide"] as const).map((value) => ({
              value,
              label:
                labels?.contentWidthOptions?.[value] ??
                { narrow: "Narrow", default: "Default", wide: "Wide" }[value],
            }))}
          />
        </ShellPanelControlRow>
      ) : null}
    </div>
  );
}

/**
 * 用户面板本体：头部（头像 / 名称 / 认证标 / meta 行）→ 徽章 → 产品自定义段
 * → 回到来处 → 链接 → 偏好设置 → 动作。对应 Figma 的 UserPanel（190:603）。
 *
 * 与 `ShellUserMenu` **组合使用**：那个是 header 上的头像按钮加弹层，弹层里
 * 装的就是本件。本件也可以单独平铺——抽屉、移动端的账户页、预览面，任何
 * 不需要「点头像才出来」的地方。两处渲染的是同一份代码，不会各自漂移。
 *
 * 平铺时外壳走 `ShellPanelSurface`（与弹层同宽、同留白、同表面），不带阴影：阴影是「浮在上面」
 * 的信号，平铺的面板没有浮起来。
 */
export function ShellUserPanel({ className, ...props }: ShellUserPanelProps) {
  return (
    <ShellPanelSurface {...(className ? { className } : {})}>
      <ShellUserPanelSections {...props} />
    </ShellPanelSurface>
  );
}

/**
 * 面板的各段内容，不含外壳。`ShellUserPanel`（平铺外壳）与 `ShellUserMenu`
 * （弹层外壳 `ShellPanelContent`）共用这一份——外壳不同，内容必须同源。
 */
function ShellUserPanelSections({
  user,
  extras,
  settings,
  portalReturn,
  links = [],
  actions = [],
  onItemSelect,
}: Omit<ShellUserPanelProps, "className">) {
  return (
    <>
      {/* 头部走 ShellPanelHeader：账户菜单的头部与产品自拼面板的头部本来就是
          同一个东西（标识 + 标题 + 贴标 + 若干 meta 行），各写一份必然漂移。 */}
      <ShellPanelHeader
        {...(user.avatarSrc ? { avatarSrc: user.avatarSrc } : {})}
        avatarAlt={user.avatarAlt ?? user.displayName}
        avatarFallback={<AvatarSilhouette className="size-media-xs" />}
        title={user.displayName}
        {...(user.statusTag
          ? {
              titleAside: (
                <StatusBadge
                  tone={user.statusTag.verified ? "success" : "neutral"}
                >
                  {user.statusTag.label}
                </StatusBadge>
              ),
            }
          : {})}
        metaRows={[
          ...(user.phone
            ? [
                {
                  key: "phone",
                  content: (
                    <span className="flex w-full items-center gap-xs">
                      <Icon
                        name="phone"
                        size="sm"
                        aria-hidden="true"
                        className="shrink-0"
                      />
                      <PhoneNumber {...user.phone} />
                    </span>
                  ),
                },
              ]
            : []),
          ...(user.uniqueLine
            ? [{ key: "unique", content: user.uniqueLine }]
            : []),
          ...(user.scope
            ? [
                {
                  key: "scope",
                  content: (
                    <span
                      data-slot="user-scope-status"
                      className="flex w-full items-center justify-between gap-xs"
                    >
                      <span className="flex min-w-0 items-center gap-xs">
                        <Icon
                          name={
                            user.scope.kind === "personal"
                              ? "user"
                              : "buildings"
                          }
                          size="sm"
                          aria-hidden="true"
                        />
                        <span className="truncate">{user.scope.label}</span>
                      </span>
                      {user.scope.switchControl ??
                        (user.scope.onSwitch ? (
                          <Button
                            variant="ghost"
                            size="icon-default"
                            aria-label={user.scope.switchLabel}
                            onClick={user.scope.onSwitch}
                          >
                            <Icon name="arrow-left-right" size="sm" />
                          </Button>
                        ) : null)}
                    </span>
                  ),
                },
              ]
            : user.meta
              ? [{ key: "meta", content: user.meta }]
              : []),
        ]}
      />

      {user.badges && user.badges.length > 0 ? (
        <div className="flex flex-wrap items-center gap-2xs">
          {user.badges.map((badge) => (
            <StatusBadge key={badge.key} tone="brand">
              {badge.label}
            </StatusBadge>
          ))}
        </div>
      ) : null}

      {extras ? <ShellUserMenuSection>{extras}</ShellUserMenuSection> : null}

      {portalReturn ? (
        <ShellUserMenuSection>
          <div className="flex items-center gap-2xs">
            <Button
              variant="ghost"
              size="default"
              className="flex-1 justify-start gap-sm"
              onClick={() => {
                onItemSelect?.();
                portalReturn.onReturn();
              }}
            >
              <Icon name="arrow-left" size="sm" />
              <span>{portalReturn.label}</span>
            </Button>
            {portalReturn.onDismiss ? (
              <Button
                variant="ghost"
                size="icon-xs"
                aria-label={portalReturn.dismissLabel ?? "Close"}
                onClick={portalReturn.onDismiss}
              >
                <Icon name="x" size="xs" />
              </Button>
            ) : null}
          </div>
        </ShellUserMenuSection>
      ) : null}

      {links.length > 0 ? (
        <ShellUserMenuSection>
          {/* 走 ShellPanelRow 而不是自己拼 Button：行的列、高、图标色由组件
              拥有，用了组件就自动一致，不必在这里跟着复刻一遍。 */}
          {links.map((link) => (
            <ShellPanelRow
              key={link.key}
              icon={link.icon}
              label={link.label}
              href={link.href}
              newTab={link.newTab ?? false}
              // 这一行会离开当前面板去到另一个页面，右端给去向图标而不是
              // 单纯的 chevron——chevron 在本面板里已经被"展开子面板"占用
              // （见 TenantPanel 的切换范围），两种去向要能一眼分开。
              trailingIcon="external-link"
              onClick={() => onItemSelect?.()}
            />
          ))}
        </ShellUserMenuSection>
      ) : null}

      {settings ? (
        <ShellUserMenuSection>{settings}</ShellUserMenuSection>
      ) : null}

      {actions.length > 0 ? (
        <ShellUserMenuSection>
          {actions.map((action) => (
            <ShellPanelRow
              key={action.key}
              icon={action.icon}
              label={action.label}
              disabled={action.disabled ?? false}
              danger={action.danger ?? false}
              // 动作就地生效，不去别处，所以右端不画去向图标。
              chevron={false}
              onClick={() => {
                onItemSelect?.();
                void action.onClick();
              }}
            />
          ))}
        </ShellUserMenuSection>
      ) : null}
    </>
  );
}

/**
 * header 上的头像按钮 + 弹层，弹层里是 `ShellUserPanel` 的内容。
 *
 * 与 `ShellUserPanel` 组合使用：本件管「入口」（触发器、在线小点、弹层的开合与
 * 落点），面板管「内容」。选中面板里任何一项都会收起弹层（「选完就关」）。
 */
export function ShellUserMenu({
  user,
  openLabel = "User menu",
  online = true,
  triggerClassName,
  contentClassName,
  statusClassName,
  align = "end",
  sideOffset = 10,
  ...panelProps
}: ShellUserMenuProps) {
  const [open, setOpen] = useState(false);

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger
        render={
          <Button
            variant="ghost"
            size="icon-default"
            aria-label={openLabel}
            title={openLabel}
            className={cn(
              "relative size-icon-xl shrink-0 rounded-full p-0",
              triggerClassName,
            )}
          >
            <ShellUserAvatar user={user} />
            {online ? (
              <span
                data-slot="user-presence"
                aria-hidden="true"
                style={{
                  width: "calc(var(--spacing-icon-sm) / 2)",
                  height: "calc(var(--spacing-icon-sm) / 2)",
                }}
                className={cn(
                  "absolute right-0 bottom-0 rounded-full",
                  "bg-success ring-2 ring-background",
                  statusClassName,
                )}
              />
            ) : null}
          </Button>
        }
      />

      {/* 外壳走 ShellPanelContent：宽度 / 四周留白 / 段间距 / 打开不抢焦点
          全部由它拥有，账户菜单与产品自拼的面板因此是同一个壳。 */}
      <ShellPanelContent
        align={align}
        sideOffset={sideOffset}
        {...(contentClassName ? { className: contentClassName } : {})}
      >
        <ShellUserPanelSections
          user={user}
          {...panelProps}
          onItemSelect={() => setOpen(false)}
        />
      </ShellPanelContent>
    </Popover>
  );
}

export type ShellDockMode = "narrow" | "wide" | "full";

export interface ShellDockProps {
  mode?: ShellDockMode | undefined;
  className?: string | undefined;
  children: ReactNode;
  /** Explicit visual geometry for controlled hosts. No overlay or modal behavior. */
  presentation?: "surface";
  width?: "narrow" | "wide" | "fill";
}

/**
 * 工作台停靠面板——外壳右缘的停靠列（助手、检查器一类的伴随内容）。
 * 三档：narrow 固定列 / wide 近半屏（clamp 480–760）/ full 全屏接管。
 *
 * 批 D（2026-08-18，原则 3）自 shell-template 的 `.assistant` 收编：console 与
 * admin 的 Varda 停靠列共用此形状，opera 亦可复用；narrow/wide 取值原样保留
 * （420px / clamp(480px,46vw,760px)），零视觉漂移。full 档的叠放从遗留的
 * z-command(4000) 收敛到 T2 的 z-modal——全屏接管本质上就是一层模态。
 */
export function ShellDock({
  mode = "narrow",
  className,
  children,
  presentation,
  width = "narrow",
}: ShellDockProps) {
  return (
    <aside
      className={cn(
        "flex min-h-0 shrink-0 flex-col border-l border-border bg-card shadow-overlay",
        presentation === "surface" &&
          (width === "narrow"
            ? "w-panel-sm"
            : width === "wide"
              ? "w-panel-lg"
              : "min-w-0 flex-1"),
        !presentation && mode === "narrow" && "w-[26.25rem]",
        !presentation && mode === "wide" && "w-[clamp(30rem,46vw,47.5rem)]",
        !presentation &&
          mode === "full" &&
          "fixed inset-0 z-modal w-auto border-l-0 shadow-none",
        className,
      )}
    >
      {children}
    </aside>
  );
}

export function ShellLegalFooter({
  copyright,
  links = [],
  legalLabel = "Legal links",
  className,
  innerClassName,
  linksClassName,
}: ShellLegalFooterProps) {
  return (
    <footer
      className={cn(
        // 区块级分隔用实线发丝线（02-visual-spec.md §3）。
        "border-t border-primary/10 dark:border-primary/20",
        "px-lg py-md text-body-small text-muted-foreground",
        className,
      )}
    >
      <div
        className={cn(
          "mx-auto flex w-full max-w-page-xl flex-wrap items-center justify-between gap-sm",
          innerClassName,
        )}
      >
        {copyright ? <span>{copyright}</span> : null}
        <nav
          className={cn("flex flex-wrap items-center gap-md", linksClassName)}
          aria-label={legalLabel}
        >
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="transition-colors duration-fast hover:text-foreground hover:underline"
              {...(link.external
                ? { target: "_blank", rel: "noopener noreferrer" }
                : {})}
            >
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </footer>
  );
}

/** 用户菜单的分段：上缘一条虚线发丝线，段内纵排。 */
function ShellUserMenuSection({ children }: { children: ReactNode }) {
  return (
    // 与 ShellPanelSection 同一组间距（gap-xs / pt-md）——用户菜单的分段和
    // 产品自拼面板的分段是同一个东西，两处间距不同会在同一条 header 上被
    // 直接对比出来。
    <div className={cn("flex flex-col gap-xs pt-md", HAIRLINE_FIELD)}>
      {children}
    </div>
  );
}

function ShellUserAvatar({ user }: { user: ShellUserMenuUser }) {
  return (
    // 只服务 header 上的触发器（32px）。面板里的大头像已经归 ShellPanelHeader，
    // 这里不再保留第二个尺寸档——两处各有一套尺寸正是"同一个头像两种大小"的
    // 由来。
    // key on src forces a remount when the avatar changes/clears so Base UI does
    // not keep a stale "loaded" status that would hide the silhouette fallback.
    <Avatar
      key={user.avatarSrc ?? "__default__"}
      className="size-icon-xl shrink-0 text-muted-foreground"
    >
      {user.avatarSrc ? (
        <AvatarImage
          src={user.avatarSrc}
          alt={user.avatarAlt ?? user.displayName}
        />
      ) : null}
      <AvatarFallback delay={0} aria-label={user.avatarAlt ?? user.displayName}>
        {/* 显式档位：触发器套在 Button 里，inlineIcon 配方会把不带 size-*
            的 svg 压到 16px，剪影必须自带尺寸类才不被截胖改瘦。 */}
        <AvatarSilhouette className="size-icon-md" />
      </AvatarFallback>
    </Avatar>
  );
}
