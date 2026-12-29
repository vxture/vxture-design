import { tenantDefaultLogoSrc } from "./tenant-assets";
/**
 * ShellPanel.tsx - 外壳弹层面板的**结构语法**（零业务语义）。
 * @package @vxture/design-system
 * @layer Presentation
 * @category Components - Shell
 *
 * 为什么单独成族：外壳上的弹层面板（当前范围切换、账户菜单、任何产品自定义
 * 面板）在多个产品里反复出现，视觉语法完全一致——头部一个标识 + 标题 + 若干
 * meta 行，往下按发丝线分段，每段一个小标题带若干行，行有三种形态（可点导航
 * 行 / 只读信息行 / 带进度条的度量行），外加一排槽位徽章。变的从来只是**内容**。
 *
 * 所以这里只收语法不收内容：本文件不认识"租户""配额""账单""等级"，也不
 * 应该认识（DS 零业务属性，见 03-patterns-guide.md §8）。产品侧拿这些件拼出
 * 自己的面板，业务词汇全部由 props 传入，各产品可以任意定制段落顺序、行数、
 * 文案，而彼此的排版/间距/字号/分隔线保持逐像素一致。
 *
 * 放 design-system 而不是 design-ui：`ShellPanelHeader` 复用同目录 `ShellChrome`
 * 的头像件，依赖方向是单向 design-system → design-ui。
 *
 * 与 `ShellUserPanel` / `ShellUserMenu` 的关系：那两个是**装配好的**用户面板
 * （前者是面板本体，后者是头像按钮 + 弹层，弹层里装前者），这里是**散件**。
 * 用户面板的分段语法就是 ShellPanelSection，两处共用同一组常量，改一处等于
 * 改两处。
 */

import * as React from "react";
import { useShellPanelControl, type ShellPanelControl } from "./panel-control";
import type { ReactNode } from "react";
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
  AvatarSilhouette,
  Button,
  RadioGroup,
  RadioGroupItem,
  Icon,
  Popover,
  PopoverTrigger,
  PopoverContent,
  Progress,
  Separator,
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
  cn,
  useBreakpoint,
} from "@vxture/design-ui";
import { IdentityCopy } from "./IdentityInfo";
import { panel } from "@vxture/design-ui/styles";
import type { IconName } from "@vxture/design-ui";

/** 面板内的段落分隔：虚线发丝线（02-visual-spec.md §3）。ShellUserMenu 同款。 */
export const SHELL_PANEL_HAIRLINE =
  "border-t border-dashed border-stroke-subtle";

/**
 * 面板行的统一列定义。**这些是内部实现，不导出**——对齐靠"用本文件的行组件"
 * 保证，不靠调用方记得引用一组类名常量。曾经把它们导出过：那等于把规范写成
 * 了一份需要人去遵守的约定，而约定的执行率就是这轮返工的由来。
 *
 * 列的算术：`px-sm` + 图标 `size-icon-sm` + `gap-md` = 内容列起点。
 */
const ROW_INSET = "px-sm";
const ROW_LEAD_WIDTH = "w-icon-sm";
const ROW_GAP = "gap-md";
const ROW_COLUMNS = cn("flex items-center", ROW_INSET, ROW_GAP);
/** 行高统一档：与默认 `Button size="md"` 同值。 */
const ROW_HEIGHT = "h-control-md";
/** 行内图标一律走弱化色，与文字拉开层级——各行自己染色是不一致的来源。 */
const ROW_ICON_TONE = "text-muted-foreground";
/**
 * 面板头部标识块（头像 / 图标）的尺寸档。它比行内图标大得多，自成一列。
 */
const IDENTITY_SIZE = "size-media-sm";
const IDENTITY_WIDTH = "w-media-sm";

/**
 * 读数 + 单位：`ShellPanelMeterRow` 的读数与 `ShellPanelRow` 的 `strong` 档
 * **共用这一份**——额度、存储、账户余额、本月账单同在一块面板里，数字的高度、
 * 单位的大小与对齐必须一模一样（owner 2026-09-25）。各写一份就会各自漂移：
 * 此前余额是 16px 数字套浅蓝底块，存储是 18px 纯数字。
 *
 * 纯数字，不套底色块：读数本身就是这一行的重点，字号已经把它拎出来了。
 */
function RowReadout({
  value,
  unit,
}: {
  value: ReactNode;
  unit?: ReactNode | undefined;
}) {
  return (
    /* 底对齐：读数比单位高一截，顶对齐会让单位浮在半空。 */
    <span className="flex shrink-0 items-end gap-2xs">
      <span className="text-title-lg font-medium tabular-nums">{value}</span>
      {unit !== undefined && unit !== null ? (
        <span className="text-label-small text-muted-foreground">{unit}</span>
      ) : null}
    </span>
  );
}

/**
 * 行首图标格。**无图标也渲染**：同一段里有的行带图标、有的不带时，缺格的那
 * 行文字会左窜一格，整段左缘就毛了。
 */
function RowLead({
  icon,
  width,
  danger = false,
}: Readonly<{
  icon?: IconName | undefined;
  width?: "row" | "identity" | undefined;
  danger?: boolean | undefined;
}>) {
  return (
    <span
      className={cn(
        "inline-grid h-full shrink-0 place-items-center",
        danger ? "text-destructive-text" : ROW_ICON_TONE,
        width === "identity" ? IDENTITY_WIDTH : ROW_LEAD_WIDTH,
      )}
      aria-hidden="true"
    >
      {icon ? (
        <Icon name={icon} size="sm" weight="regular" className="size-icon-sm" />
      ) : null}
    </span>
  );
}

/* ─────────────────────────── 面板外壳 ─────────────────────────── */

const shellPanelLayout = "flex w-80 max-w-full flex-col gap-md p-md";

export interface ShellPanelContentProps extends React.ComponentPropsWithoutRef<
  typeof PopoverContent
> {}

/**
 * 面板的浮层外壳：固定宽度、四周留白、段间距、以及**打开时不抢焦点**。
 *
 * 单独成件而不是让每个面板各写一串 className：这几样是"面板长什么样"的
 * 定义，散在调用点就等于每加一个面板都要抄一遍，抄漏一项就出现一个宽度或
 * 内距不同的异类（本轮之前 ShellUserMenu 与 TenantPanel 正是各写各的）。
 *
 * `initialFocus={false}` 禁止自动聚焦：Base UI 默认把焦点移进浮层的第一个可聚焦元素，对
 * **菜单**是对的（用户就是来选一项的），但这类面板是"看一眼当前状态、顺手
 * 点个入口"，一打开就有个下拉被套上焦点环，读起来像是它已经被选中、正等着
 * 输入。触发器保持焦点，Tab 仍可正常进入面板，键盘可达性不受影响。
 */
export const ShellPanelContent = React.forwardRef<
  React.ComponentRef<typeof PopoverContent>,
  Readonly<ShellPanelContentProps>
>(function ShellPanelContent(
  { className, sideOffset = 16, initialFocus = false, ...props },
  ref,
) {
  return (
    <PopoverContent
      ref={ref}
      sideOffset={sideOffset}
      initialFocus={initialFocus}
      className={cn(
        /* w-80(320px) 是**组件尺寸**，不进 T2 刻度（01-usage.md §3，
           PopoverContent 自己的 w-72 同理）。

           **必须写成字面量**，不能抽成常量再模板拼接：类名由消费方的 Tailwind
           扫描本包源码生成，扫描器只认源码里出现过的完整串——拼出来的 `w-80`
           它看不见，于是那条规则根本不会被 emit，运行时表现为"宽度设了没生效"。
           Scope triggers keep their own compact width. */
        shellPanelLayout,
        "max-h-(--available-height) overflow-y-auto",
        className,
      )}
      {...props}
    />
  );
});

export interface ShellPanelSurfaceProps extends React.HTMLAttributes<HTMLDivElement> {}

/**
 * 面板的**平铺外壳**：`ShellPanelContent` 的不弹层版本。
 *
 * 面板不一定装在弹层里——抽屉、设置页、移动端账户页、预览面都会直接平铺。
 * 此前平铺时没有可用的外壳，调用方只能手写一个 div，宽度、留白、边线各写
 * 各的（本仓预览就曾把边线写成 `border border-border`，与弹层的
 * `ring-1 ring-foreground/10` 颜色与画法都不同）。外壳归组件，业务系统拼出来
 * 的面板才能与弹层里的逐像素一致。
 *
 * 与 `ShellPanelContent` 同宽、同留白、同段间距、同表面（`panel.base` +
 * 圆角）；**不带阴影**——阴影是「浮在上面」的信号，平铺的面板没有浮起来。
 */
export function ShellPanelSurface({
  className,
  ...props
}: Readonly<ShellPanelSurfaceProps>) {
  return (
    <div
      className={cn(panel.base, "rounded-md", shellPanelLayout, className)}
      {...props}
    />
  );
}

/* ─────────────────────────── 段落 ─────────────────────────── */

export interface ShellPanelSectionProps {
  /** 段落小标题；不传则只有分隔线，没有标题行。 */
  title?: ReactNode | undefined;
  /** 是否画上缘分隔线。面板第一段传 false，否则弹层顶部会多一条线。 */
  divided?: boolean | undefined;
  children: ReactNode;
  className?: string | undefined;
}

export function ShellPanelSection({
  title,
  divided = true,
  children,
  className,
}: Readonly<ShellPanelSectionProps>) {
  return (
    <div
      className={cn(
        // 段内行距 gap-xs、段与分隔线之间 pt-md。原来是 gap-2xs(4) / pt-sm(10)：
        // 行本身没有边框也没有底色，靠留白分界，4px 不足以把两行读成两件事，
        // 整段糊成一片；分隔线上方那一档同理，线贴着上一段的最后一行。
        "flex flex-col gap-xs",
        divided && cn("pt-md", SHELL_PANEL_HAIRLINE),
        className,
      )}
    >
      {title ? <ShellPanelSectionTitle>{title}</ShellPanelSectionTitle> : null}
      {children}
    </div>
  );
}

/**
 * 段落小标题。单独导出是因为不是每处分段都由 `ShellPanelSection` 渲染
 * （`ShellPreferencePanel` 自己就是一段），标题样式仍需同源——左内距与行的
 * 左内距同档，标题左缘对齐各行图标左缘。
 */
export function ShellPanelSectionTitle({
  children,
}: Readonly<{ children: ReactNode }>) {
  return (
    <p className={cn(ROW_INSET, "text-label-small text-muted-foreground")}>
      {children}
    </p>
  );
}

/* ─────────────────────────── 头部 ─────────────────────────── */

export interface ShellPanelHeaderProps {
  /** 标识：图标名（走 Icon）或图片地址（走 Avatar）二选一，都不传则不渲染。 */
  icon?: IconName | undefined;
  avatarSrc?: string | undefined;
  avatarAlt?: string | undefined;
  /** 头像加载失败/未设置时的占位内容；不传则回落到 `icon`。 */
  avatarFallback?: ReactNode | undefined;
  /**
   * 标识块的画法：
   * - `"avatar"`（默认）——圆形头像位，**主体是人**时用（用户面板）。
   * - `"logo"` - host organization logo in a rounded-square frame.
   * - `"icon"`——不画圆、只放一个图标，**主体是组织/项目**时用（租户、工作区）。
   *   给一个组织画头像圈会让它看起来像个人。
   *
   * 两档占同一列宽，所以同一面板里混用也不会错行。
   */
  lead?: "avatar" | "logo" | "icon" | undefined;
  /**
   * 紧凑档：只对 `lead="icon"` 生效。图标（24px）不再占 48px 的标识列，贴着内距
   * 排，标题随之左移到与下方列表项的文字大致同列。
   *
   * 用在**列表里的组标题**（`ShellScopePanel` 的租户行）：标识列是给面板顶部
   * 那种大头部用的，放进列表会把组名推得比它下面的子项还靠右，层级读反
   * （owner 2026-09-25）。缺省 false，面板顶部的头部不受影响。
   */
  compact?: boolean | undefined;
  title: ReactNode;
  /** Full name to reveal when the visible identity uses a short name. */
  titleTooltip?: string | undefined;
  /** 标题右侧的贴标（认证状态之类），由调用方直接给节点——DS 不判断"什么算已认证"。 */
  titleAside?: ReactNode | undefined;
  /** Keep the identity title fully visible in a scope/resource panel. */
  titleWrap?: boolean | undefined;
  /**
   * 标题下的若干 meta 行。每行可带自己的前置图标；行内容是节点，产品侧爱放
   * 什么放什么。传空数组或不传则没有 meta 区。
   */
  /**
   * 语气。`"muted"` 把标题降到副文级——用在「这一组不是你当前所在的那一组」
   * 的场合（范围切换面板里的非当前租户）。meta 行本来就是副文级，不受影响。
   */
  tone?: "default" | "muted" | undefined;
  metaRows?: ReadonlyArray<{
    key: string;
    icon?: IconName | undefined;
    content: ReactNode;
  }>;
  className?: string | undefined;
}

export function ShellPanelHeader({
  icon,
  avatarSrc,
  avatarAlt,
  avatarFallback,
  lead = "avatar",
  compact = false,
  title,
  titleTooltip,
  titleAside,
  titleWrap = false,
  tone = "default",
  metaRows = [],
  className,
}: Readonly<ShellPanelHeaderProps>) {
  avatarSrc = lead === "logo" ? avatarSrc || tenantDefaultLogoSrc : avatarSrc;
  /* 只放图标时也占满标识列宽——否则同一面板里两种头部会错开一格。
     紧凑档例外：列表里的组标题不与面板顶部的头部同列，不必占这一列。 */
  const bareIcon =
    lead === "icon" && icon ? (
      <span
        className={cn(
          !compact && IDENTITY_WIDTH,
          "flex shrink-0 justify-center text-muted-foreground",
        )}
      >
        <Icon name={icon} size="lg" />
      </span>
    ) : null;
  return (
    // items-center：标识块 48px 比它右侧的两三行文字高，items-start 会让头像
    // 顶着第一行、下方留一截空白，看起来像掉了一行内容。
    <div
      data-slot="shell-panel-header"
      className={cn("flex items-center", ROW_INSET, ROW_GAP, className)}
    >
      {bareIcon}
      {lead !== "icon" ? (
        <Avatar
          // key on src：头像换/清空时强制重挂，否则 Base UI 会留着上一次的
          // "已加载"状态，占位内容再也不显示。
          key={avatarSrc ?? "__default__"}
          className={cn(
            compact ? "size-icon-lg" : IDENTITY_SIZE,
            "shrink-0 text-muted-foreground",
            lead === "logo" && "rounded-sm",
          )}
        >
          {avatarSrc ? (
            <AvatarImage src={avatarSrc} alt={avatarAlt ?? ""} />
          ) : null}
          <AvatarFallback
            className={
              lead === "logo" ? "rounded-sm bg-transparent" : undefined
            }
            delay={0}
            role="img"
            aria-label={
              avatarAlt ?? (typeof title === "string" ? title : "Avatar")
            }
          >
            {avatarFallback ??
              (lead === "avatar" ? (
                <AvatarSilhouette />
              ) : (
                <img
                  src={tenantDefaultLogoSrc}
                  alt=""
                  className="size-full object-cover"
                />
              ))}
          </AvatarFallback>
        </Avatar>
      ) : null}

      <IdentityCopy
        name={title}
        nameTooltip={titleTooltip}
        nameAside={titleAside}
        tone={tone}
        titleWrap={titleWrap}
        secondary={
          metaRows.length ? (
            <>
              {metaRows.map((row) => (
                <span
                  key={row.key}
                  data-slot="identity-meta-row"
                  className="flex min-w-0 items-center gap-xs"
                >
                  {row.icon ? (
                    <Icon
                      name={row.icon}
                      className="shrink-0 text-muted-foreground"
                    />
                  ) : null}
                  <span className="min-w-0 flex-1">{row.content}</span>
                </span>
              ))}
            </>
          ) : undefined
        }
      />
    </div>
  );
}

/* ─────────────────────────── 行 ─────────────────────────── */

export interface ShellPanelRowProps extends Omit<
  React.ButtonHTMLAttributes<HTMLButtonElement>,
  "onClick" | "value"
> {
  icon?: IconName | undefined;
  label: ReactNode;
  /** 副行文案（label 下方一行小字）。 */
  description?: ReactNode | undefined;
  /** 右侧值（数量、金额、当前选中项…）。 */
  value?: ReactNode | undefined;
  /**
   * 值的单位（RMB、分、MB…）。单独一个槽位而不是让调用方拼进 `value`：
   * 单位要比数值轻一档，拼成一个字符串就只能同色同字重。
   */
  unit?: ReactNode | undefined;
  /**
   * 值的语气：
   * - `"muted"`（默认）——小一号的灰字，用在「顺带说一下」的值上（当前语言、
   *   已选项）。
   * - `"strong"`——大号纯数字读数（18px 原子字号），用在「这一行就是为了让人看这个数」
   *   的行上（账户余额、本月账单）。与 `ShellPanelMeterRow` 的读数**同一份渲染**，
   *   同一块面板里余额与存储的数字高度、单位、对齐一模一样。不套底色块
   *   （owner 2026-09-25）。
   *
   * 不做成 `danger` 那样的语义色档：这里区分的是**轻重**不是吉凶，余额为负该由
   * 调用方换文案或换行，不是把块染红。
   */
  valueTone?: "muted" | "strong" | undefined;
  /** 是否显示默认去向图标。有 onClick/href 时默认为 true。 */
  chevron?: boolean | undefined;
  /**
   * 覆盖默认去向图标。同页导航和面板入口默认用 chevron，新标签页链接默认用
   * `external-link`。
   */
  trailingIcon?: IconName | undefined;
  /** 在新标签页打开（仅 href 生效），自动补 rel。 */
  newTab?: boolean | undefined;
  /**
   * 危险动作（登出、删除…），destructive 语义色——与 ActionMenu 的 danger
   * 同一判断：文字与图标着色、hover 淡红底，不做实心红（危险项常与常规项
   * 挨着，实心底会让整个面板看起来在报警）。
   */
  danger?: boolean | undefined;
  /** 选中/展开态——用 secondary 底色标注，跟 hover 区分。 */
  active?: boolean | undefined;
  disabled?: boolean | undefined;
  href?: string | undefined;
  /** 渲染链接时用的组件（Next 的 Link 之类）；不传走原生 a。 */
  linkComponent?: React.ElementType | undefined;
  onClick?: (() => void) | undefined;
  className?: string | undefined;
}

/**
 * 面板里的一行。三态由 props 组合决定，不另开变体：
 * - 有 `onClick`/`href` → 可点，右侧显示去向图标，hover 有反馈
 * - 只有 `label`/`value` → 只读信息行（渲染成 div，不进 tab 序）
 * - `disabled` → 保留结构与文案，去掉交互（"功能在这里，但现在不可用"）
 */
export const ShellPanelRow = React.forwardRef<
  HTMLButtonElement,
  Readonly<ShellPanelRowProps>
>(function ShellPanelRow(
  {
    icon,
    label,
    description,
    value,
    unit,
    valueTone = "muted",
    chevron,
    trailingIcon,
    newTab = false,
    active = false,
    disabled = false,
    danger = false,
    href,
    linkComponent,
    onClick,
    className,
    ...buttonProps
  },
  ref,
) {
  const interactive = Boolean(onClick || href) && !disabled;
  const destinationIcon = href && newTab ? "external-link" : "chevron-right";
  const trailing =
    trailingIcon ??
    ((chevron ?? Boolean(onClick || href)) ? destinationIcon : undefined);

  const inner = (
    <>
      <RowLead icon={icon} danger={danger} />
      <span className="flex min-w-0 flex-1 flex-col items-start gap-0 text-left">
        <span className="w-full truncate text-label-lg">{label}</span>
        {description ? (
          <span className="w-full truncate text-body-small text-muted-foreground">
            {description}
          </span>
        ) : null}
      </span>
      {value !== undefined && value !== null ? (
        valueTone === "strong" ? (
          <RowReadout value={value} unit={unit} />
        ) : (
          /* 底对齐：数值比单位高一截，顶对齐会让单位浮在半空。 */
          <span className="flex shrink-0 items-end gap-2xs">
            <span className="text-body-small text-muted-foreground tabular-nums">
              {value}
            </span>
            {unit !== undefined && unit !== null ? (
              <span className="text-label-small text-muted-foreground">
                {unit}
              </span>
            ) : null}
          </span>
        )
      ) : null}
      {trailing ? (
        <Icon
          name={trailing}
          size="xs"
          className={cn("shrink-0", ROW_ICON_TONE)}
        />
      ) : null}
    </>
  );

  // 行高走统一档而不是 h-auto：同一个面板里"只有一行文字"的行和"文字+副行"
  // 的行若各按内容撑高，段落里就会出现两三种行高。带副行时才放开高度。
  const shared = cn(
    "w-full items-center justify-start",
    description ? "h-auto py-xs" : ROW_HEIGHT,
    ROW_INSET,
    ROW_GAP,
    "flex",
    danger &&
      "text-destructive-text hover:bg-destructive-muted hover:text-destructive-muted-foreground",
    className,
  );

  return (
    <RowFrame
      interactive={interactive}
      buttonProps={{ ...buttonProps, ref }}
      href={href}
      linkComponent={linkComponent}
      onClick={onClick}
      newTab={newTab}
      active={active}
      disabled={disabled}
      className={shared}
    >
      {inner}
    </RowFrame>
  );
});

/**
 * 行的外框：不可点是 `div`，有 `href` 是链接，只有 `onClick` 是按钮。
 * `ShellPanelRow` 与 `ShellPanelMeterRow` **共用这一份**——同一块面板里的行，
 * 悬停底色、焦点环、选中态、禁用态必须一样（owner 2026-09-25：TenantPanel 六个
 * 条目都要能点）。
 */
function RowFrame({
  interactive,
  buttonProps,
  href,
  linkComponent,
  onClick,
  newTab,
  active,
  disabled,
  className,
  children,
}: {
  interactive: boolean;
  buttonProps?: React.ButtonHTMLAttributes<HTMLButtonElement> & {
    ref?: React.Ref<HTMLButtonElement>;
  };
  href?: string | undefined;
  linkComponent?: React.ElementType | undefined;
  onClick?: (() => void) | undefined;
  newTab: boolean;
  active: boolean;
  disabled: boolean;
  className: string;
  children: ReactNode;
}) {
  if (!interactive) {
    return (
      <div
        aria-disabled={disabled || undefined}
        className={cn(
          className,
          "rounded-md",
          disabled && "opacity-disabled",
          active && "bg-secondary",
        )}
      >
        {children}
      </div>
    );
  }

  if (href) {
    const Link = linkComponent ?? "a";
    return (
      <Button
        variant={active ? "secondary" : "ghost"}
        size="default"
        className={className}
        nativeButton={false}
        render={
          <Link
            href={href}
            onClick={onClick}
            {...(newTab
              ? { target: "_blank", rel: "noreferrer noopener" }
              : {})}
          >
            {children}
          </Link>
        }
      />
    );
  }

  return (
    <Button
      variant={active ? "secondary" : "ghost"}
      size="default"
      className={className}
      onClick={onClick}
      {...buttonProps}
    >
      {children}
    </Button>
  );
}

/* ─────────────────────────── 控件行 ─────────────────────────── */

export interface ShellPanelControlRowProps {
  icon?: IconName | undefined;
  /** 无障碍名 / tooltip；这一行通常没有可见文字标签，靠图标 + 控件自解释。 */
  label?: ReactNode | undefined;
  /** 控件本体（下拉、分段控件、开关…）占满内容列。 */
  children: ReactNode;
  className?: string | undefined;
}

/**
 * 装控件的一行：左边图标格，右边控件铺满内容列。与 `ShellPanelRow` 共用同一
 * 套列/高，所以偏好设置那几行的图标与上下的链接行、动作行严格同列——这件事
 * 由组件保证，不由调用方拼 flex 时自觉对齐。
 */
export function ShellPanelControlRow({
  icon,
  label,
  children,
  className,
}: Readonly<ShellPanelControlRowProps>) {
  return (
    <div
      className={cn(ROW_COLUMNS, ROW_HEIGHT, className)}
      title={typeof label === "string" ? label : undefined}
    >
      <RowLead icon={icon} />
      <div className="min-w-0 flex-1">{children}</div>
    </div>
  );
}

/* ─────────────────────────── 度量行 ─────────────────────────── */

export interface ShellPanelMeterRowProps {
  icon?: IconName | undefined;
  label: ReactNode;
  /** 副行文案（label 下方一行小字），与 `ShellPanelRow.description` 同义。 */
  description?: ReactNode | undefined;
  /**
   * 当前读数（`300`）。与 `valueLabel` 分工不同：这个是**一眼要看到的数**，
   * 排在进度条上方、大一号；`valueLabel` 是条下方那句把数讲清楚的话。
   */
  value?: ReactNode | undefined;
  /** 读数的单位（分、MB…）。比读数轻一档，见 `ShellPanelRow.unit`。 */
  unit?: ReactNode | undefined;
  /**
   * 进度条**下方**的用量文案，**成品字符串**由调用方给——单位、进制、小数位、
   * 货币全是业务判断（字节按 1024、额度按千分位、金额按币种），DS 不做这些决定。
   */
  valueLabel?: ReactNode | undefined;
  /** Concise rows show details on hover/focus; inline remains available for full diagnostics. */
  detailsMode?: "tooltip" | "inline";
  /** 0–100。超出范围会被夹紧，避免进度条溢出容器。 */
  percent: number;
  /**
   * 可点：与 `ShellPanelRow` 同一套参数、同一个外框（`RowFrame`）——同一块面板里
   * 读数行与普通行的悬停、焦点、角标一致。去向（控制台里的额度页、存储页…）由
   * 调用方给，DS 不认识任何控制台地址。
   */
  href?: string | undefined;
  /** 见 `ShellPanelRow.linkComponent`。 */
  linkComponent?: React.ElementType | undefined;
  onClick?: (() => void) | undefined;
  /** 在新标签页打开（仅 href 生效），自动补 rel。 */
  newTab?: boolean | undefined;
  /** 右端"可进入"角标。有 onClick/href 时默认为 true，与 `ShellPanelRow` 一致。 */
  chevron?: boolean | undefined;
  className?: string | undefined;
}

export function ShellPanelMeterRow({
  icon,
  label,
  description,
  value,
  unit,
  valueLabel,
  detailsMode = "inline",
  percent,
  href,
  linkComponent,
  onClick,
  newTab = false,
  chevron,
  className,
}: Readonly<ShellPanelMeterRowProps>) {
  const labelId = React.useId();
  const safe = Number.isFinite(percent)
    ? Math.max(0, Math.min(100, percent))
    : 0;
  const interactive = Boolean(onClick || href);
  const showChevron = chevron ?? interactive;
  return (
    /*
     * 两栏：左边是「这是什么」，右边是「现在多少」。
     *
     * 进度条排在**右栏**而不是横跨整行：同一段里相邻的几条（额度、存储）右缘
     * 对齐、长度可比，读的人扫一眼就知道哪个更满。横跨整行时每条的起点被各自
     * 标签的长度推着走，比不了。
     *
     * 右栏取 2/5 宽而不是一半：320px 面板里还要容纳左侧图标、三处间距和
     * 可选的进入角标。取一半时，可点的「AI Credits」左栏只剩约 64px，标题
     * 被截断；2/5 留出约 96px，同时让相邻度量行的进度条保持等宽、右缘对齐。
     * 取比例而不是定死像素，面板宽度被调用方覆写时仍能跟随。
     *
     * 内部一律用 span：可点时外框是 <a> / <button>，里面放 div 不合法。
     */
    <RowFrame
      interactive={interactive}
      href={href}
      linkComponent={linkComponent}
      onClick={onClick}
      newTab={newTab}
      active={false}
      disabled={false}
      className={cn(
        "flex h-auto w-full items-center justify-start py-xs",
        ROW_INSET,
        ROW_GAP,
        className,
      )}
    >
      <RowLead icon={icon} />
      <span className="flex min-w-0 flex-1 flex-col items-start text-left">
        <span id={labelId} className="w-full truncate text-label-lg">
          {label}
        </span>
        {description ? (
          <span className="w-full truncate text-body-small text-muted-foreground">
            {description}
          </span>
        ) : null}
      </span>
      <TooltipProvider>
        <Tooltip>
          <TooltipTrigger
            render={
              <span
                tabIndex={
                  detailsMode === "tooltip" && valueLabel ? 0 : undefined
                }
                aria-label={
                  detailsMode === "tooltip" && typeof valueLabel === "string"
                    ? valueLabel
                    : undefined
                }
                className="flex w-2/5 shrink-0 flex-col items-end gap-2xs"
              >
                {value !== undefined && value !== null ? (
                  <RowReadout value={value} unit={unit} />
                ) : null}
                <Progress
                  value={safe}
                  aria-labelledby={labelId}
                  className="w-full"
                />
                {detailsMode === "inline" &&
                valueLabel !== undefined &&
                valueLabel !== null ? (
                  <span className="w-full whitespace-normal break-words text-right text-body-small text-muted-foreground tabular-nums">
                    {valueLabel}
                  </span>
                ) : null}
              </span>
            }
          />
          {detailsMode === "tooltip" && valueLabel ? (
            <TooltipContent>{valueLabel}</TooltipContent>
          ) : null}
        </Tooltip>
      </TooltipProvider>
      {showChevron ? (
        <Icon
          name="chevron-right"
          size="xs"
          className={cn("shrink-0", ROW_ICON_TONE)}
        />
      ) : null}
    </RowFrame>
  );
}

/* ─────────────────────────── 槽位排 ─────────────────────────── */

export interface ShellPanelSlot {
  key: string;
  /** Host-owned badge artwork (PNG, JPG, SVG or another browser image format). */
  src: string;
  /** 悬停说明；同时作为无障碍名。 */
  label: string;
  /** Defaults to earned; locked artwork is muted without replacing its image. */
  earned?: boolean | undefined;
}

export interface ShellPanelSlotsProps {
  /** 整排的无障碍名，例如"账户标识"。 */
  label: string;
  slots: ReadonlyArray<ShellPanelSlot>;
  /** Four or five stable positions; missing items retain a quiet placeholder. */
  capacity?: 4 | 5;
  /** Localized hint for empty positions. */
  emptySlotLabel?: string | undefined;
  className?: string | undefined;
}

function AccountMarkerPlaceholder() {
  return (
    <span
      data-slot="account-marker-placeholder-artwork"
      className="grid size-icon-md shrink-0 place-items-center rounded-full bg-muted-foreground/10"
    >
      <Icon
        name="medal"
        size="xs"
        weight="fill"
        className="text-muted-foreground opacity-subtle"
      />
    </span>
  );
}

/**
 * 徽章与偏好控件共用内容列。首列只留出图标位置，徽章之间均分可用空间。
 */
export function ShellPanelSlots({
  label,
  slots,
  capacity = 5,
  emptySlotLabel,
  className,
}: Readonly<ShellPanelSlotsProps>) {
  return (
    <div
      role="group"
      aria-label={label}
      aria-description={slots.length < capacity ? emptySlotLabel : undefined}
      className={cn(ROW_COLUMNS, "min-h-control-md", className)}
    >
      <RowLead />
      {/* Artwork owns its silhouette: no icon inset, circle mask or colored disc. */}
      <span
        data-slot="account-marker-slots"
        className="flex min-w-0 flex-1 flex-wrap items-center justify-between gap-2xs"
      >
        {Array.from({ length: capacity }, (_, index) => {
          const slot = slots[index];
          return slot ? (
            <span
              key={slot.key}
              data-slot="account-marker"
              title={slot.label}
              role="img"
              aria-label={slot.label}
              className={cn(
                "block size-media-xs shrink-0",
                slot.earned === false && "grayscale opacity-muted",
              )}
            >
              <Avatar
                key={slot.src}
                data-slot="account-marker-frame"
                className="size-full rounded-none bg-transparent"
              >
                <AvatarImage
                  src={slot.src}
                  alt=""
                  className="size-full rounded-none object-cover"
                />
                <AvatarFallback
                  delay={0}
                  aria-hidden="true"
                  className="size-full"
                >
                  <AccountMarkerPlaceholder />
                </AvatarFallback>
              </Avatar>
            </span>
          ) : (
            <span
              key={`empty-${index}`}
              data-slot="account-marker-placeholder"
              aria-hidden="true"
              title={emptySlotLabel}
              className="grid size-media-xs shrink-0 place-items-center"
            >
              <AccountMarkerPlaceholder />
            </span>
          );
        })}
      </span>
    </div>
  );
}

/* ─────────────────────────── 范围触发器 ─────────────────────────── */

/* ─────────────────────────── 范围切换面板 ─────────────────────────── */

export interface ShellScopeOption {
  key: string;
  icon?: IconName | undefined;
  label: ReactNode;
  /** 副行小字（说明、用途…）。 */
  description?: ReactNode | undefined;
  disabled?: boolean | undefined;
}

/** One anchored panel, with a keyboard-focusable return and DS typography. */
export function ShellPanelPage({
  title,
  backLabel,
  onBack,
  children,
}: Readonly<{
  title: ReactNode;
  backLabel: string;
  onBack: () => void;
  children: ReactNode;
}>) {
  const back = React.useRef<HTMLButtonElement>(null);
  React.useEffect(() => {
    back.current?.focus();
  }, []);
  return (
    <section
      data-slot="shell-panel-page"
      className="flex min-w-0 flex-col gap-md"
    >
      <div className="flex items-center gap-sm border-b border-dashed border-stroke-subtle pb-md">
        <Button
          ref={back}
          variant="ghost"
          size="icon-default"
          aria-label={backLabel}
          onClick={onBack}
        >
          <Icon name="arrow-left" size="sm" />
        </Button>
        <h2 className="text-title-default">{title}</h2>
      </div>
      {children}
    </section>
  );
}

export interface ShellScopeGroup {
  key: string;
  logoSrc?: string | undefined;
  /** 组标识图标（组织、项目…）。 */
  icon?: IconName | undefined;
  title: ReactNode;
  titleTooltip?: string | undefined;
  /** 标题右侧的附加块，通常是一枚类型标记（`<Badge>`）。 */
  titleAside?: ReactNode | undefined;
  /** 标题下一行的小字，通常是编号或标识码。 */
  meta?: ReactNode | undefined;
  options: ReadonlyArray<ShellScopeOption>;
}

export interface ShellScopePanelProps extends ShellPanelControl {
  /** Omit for inline presentation; provide a ref-forwarding trigger for the standard popover. */
  trigger?: React.ReactElement;
  /** Align to the parent panel's bottom, or stack beneath it on narrow screens. */
  placement?: "adjacent";
  /** Visible status content while there are no scope groups to render. */
  emptyContent?: ReactNode;
  groups: ReadonlyArray<ShellScopeGroup>;
  /**
   * 当前所在项的 key。**跨组唯一**——人一次只在一个范围里，所以选中态由这一个
   * 值决定，而不是每个 option 自带一个 `active`。后者允许"两个组各自选中一项"
   * 这种画得出来但讲不通的状态。
   */
  value?: string | undefined;
  onSelect?: ((key: string) => void) | undefined;
  /** 整个菜单的无障碍名（"切换租户与工作区"）。 */
  ariaLabel: string;
  className?: string | undefined;
}

/**
 * 范围切换面板——**最常见的用法就是切换租户与工作空间**。
 *
 * 「Scope（范围）」指用户当前在哪个容器里工作。叫 Scope 不叫 Tenant，是因为
 * DS 不收业务名词（03-patterns-guide §8）：同一个件也可以用来切业务域、项目、
 * 环境。但读代码时把它当成「租户切换」来理解，十有八九是对的。
 *
 * 两级——**组**与**项**，对应租户与其下的工作空间。组件只认识"若干组、每组
 * 若干项、全局选中其中一项"。
 *
 * 不绑定弹层：可以装进弹层由 `ShellScopeButton` 点开，也可以直接平铺在页面上。
 *
 * 语义照本仓既有的两处单选面板（`ShellLauncher` / `LocaleSelectPanel`）：
 * `role="menu"` + `menuitemradio` + `aria-checked`，选中项尾部补一个对勾。
 * 没有改用 `listbox`——那套要求方向键在选项间移动，而这里每一项都是原生按钮、
 * 靠 Tab 走；只把角色名换成 listbox 而不实现方向键，读屏器会承诺一个不存在的
 * 操作方式。
 *
 * **非当前组整体降调**（组标题走 `tone="muted"`）：面板里同时列着好几个组，
 * 不降调的话「我在哪」要靠找那个对勾，而对勾在一屏之外。
 */
export function ShellScopePanel({
  trigger,
  placement,
  open: controlledOpen,
  defaultOpen,
  onOpenChange,
  ...props
}: Readonly<ShellScopePanelProps>) {
  const [open, setOpen] = useShellPanelControl({
    open: controlledOpen,
    defaultOpen,
    onOpenChange,
  });
  const { isLg } = useBreakpoint();
  const adjacent = placement === "adjacent";
  const triggerRef = React.useRef<HTMLButtonElement>(null);
  const parentPanel = React.useCallback(
    () => triggerRef.current?.closest('[data-slot="popover-content"]') ?? null,
    [],
  );
  const adjacentAnchor = React.useCallback(
    () => parentPanel() ?? triggerRef.current,
    [parentPanel],
  );
  if (!trigger) return <ScopePanelBody {...props} />;
  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger render={trigger} ref={triggerRef} />
      <ShellPanelContent
        aria-label={props.ariaLabel}
        anchor={adjacent ? adjacentAnchor : undefined}
        side={adjacent && !isLg ? "bottom" : "right"}
        align={adjacent && isLg ? "end" : "start"}
        sideOffset={adjacent && isLg ? () => (parentPanel() ? -8 : 8) : 8}
        collisionPadding={8}
        onClick={adjacent ? (event) => event.stopPropagation() : undefined}
      >
        <ScopePanelBody
          {...props}
          onSelect={(key) => {
            if (key === props.value) return;
            props.onSelect?.(key);
            setOpen(false);
          }}
        />
      </ShellPanelContent>
    </Popover>
  );
}

/** One body for both presentations; no separate tenant/user picker implementation. */
function ScopePanelBody({
  groups,
  value,
  onSelect,
  ariaLabel,
  className,
  emptyContent,
}: Readonly<ShellScopePanelProps>) {
  if (!groups.length && emptyContent !== undefined) return <>{emptyContent}</>;
  return (
    <RadioGroup
      value={value}
      onValueChange={(next) => {
        if (typeof next === "string") onSelect?.(next);
      }}
      aria-label={ariaLabel}
      className={cn("flex flex-col gap-md", className)}
    >
      {groups.map((group, index) => {
        const current = group.options.some((o) => o.key === value);
        return (
          <React.Fragment key={group.key}>
            {index > 0 ? <Separator /> : null}
            {/*
             * 组用 role="group" 而不是靠视觉分隔表达：读屏器线性念下来时，
             * 分隔线与缩进都不存在，没有 group 就是一长串选项。
             */}
            <div
              role="group"
              data-slot="scope-group"
              className="flex flex-col gap-sm"
            >
              {/* 紧凑头部：组名与下方项的文字大致同列，项的图标比组图标缩进
                  一档——层级靠缩进读出来，而不是靠组名被标识列推到最右。 */}
              <ShellPanelHeader
                lead={group.logoSrc ? "logo" : "icon"}
                {...(group.logoSrc ? { avatarSrc: group.logoSrc } : {})}
                compact
                titleWrap={!group.titleTooltip}
                {...(group.icon ? { icon: group.icon } : {})}
                title={group.title}
                titleTooltip={group.titleTooltip}
                {...(group.titleAside ? { titleAside: group.titleAside } : {})}
                tone={current ? "default" : "muted"}
                metaRows={
                  group.meta
                    ? [{ key: `${group.key}-meta`, content: group.meta }]
                    : []
                }
              />
              {/* 项比组缩进一档（pl-md）：它们从属于上面那个组，项的图标落在
                  组图标右侧。

                  **项的文字与组名同列**（owner 2026-09-25）。默认密度下：
                    组名起点 = px-sm 10 + 组图标 24 + gap-md 16          = 50
                    项文字起点 = pl-md 16 + px-sm 10 + 项图标 16 + gap-xs 8 = 50
                  所以项图标取 sm（16px）、图标与文字间距取 gap-xs。等式成立的
                  条件是 24 = 16 + xs，只在默认密度精确；紧凑 / 宽松密度下
                  xs 为 4 / 10，差 4 / 2px。 */}
              <div className="flex flex-col gap-2xs pl-md">
                {group.options.map((option) => {
                  const selected = option.key === value;
                  return (
                    <RadioGroupItem
                      key={option.key}
                      value={option.key}
                      nativeButton
                      render={<Button variant="ghost" />}
                      disabled={option.disabled ?? false}
                      className={cn(
                        /*
                         * 共用 DS control-lg 最小高度，双行能随字号和密度撑高。
                         */
                        "aspect-auto border-transparent rounded-md shadow-none h-auto min-h-control-lg w-full justify-start gap-xs px-sm py-2xs text-left",
                        /*
                         * 当前工作区采用品牌淡底，与打开切换面板的入口同色。
                         * 其他工作区保留普通动作的背景和悬停态。
                         */
                        selected
                          ? "bg-primary-muted text-primary-muted-foreground hover:bg-primary-muted-hover"
                          : "text-foreground hover:bg-accent",
                      )}
                    >
                      {option.icon ? (
                        <Icon
                          name={option.icon}
                          size="sm"
                          className="shrink-0"
                        />
                      ) : null}
                      <span className="flex min-w-0 flex-1 flex-col items-start gap-0">
                        <span className="w-full whitespace-normal break-words text-label-lg">
                          {option.label}
                        </span>
                        {option.description ? (
                          <span className="w-full truncate text-body-small text-muted-foreground">
                            {option.description}
                          </span>
                        ) : null}
                      </span>
                      {selected ? (
                        <Icon
                          name="check-circle"
                          size="md"
                          className="shrink-0 text-muted-foreground"
                        />
                      ) : null}
                    </RadioGroupItem>
                  );
                })}
              </div>
            </div>
          </React.Fragment>
        );
      })}
    </RadioGroup>
  );
}

export interface ShellScopeButtonProps {
  /** Full scope label with context/caret, or a compact label trigger without them. */
  appearance?: "default" | "compact" | undefined;
  logoSrc?: string | undefined;
  icon?: IconName | undefined;
  label: ReactNode;
  /** Full name exposed on hover or keyboard focus when the label is abbreviated. */
  labelTooltip?: string | undefined;
  /** Optional secondary context, shown after a slash in body-small and a muted tone. */
  contextLabel?: ReactNode;
  /** 无障碍名/tooltip；label 是节点时必须给。 */
  ariaLabel: string;
  active?: boolean | undefined;
  /** 是否画下拉角标。只作展示、不可点的场合传 false。 */
  caret?: boolean | undefined;
  onClick?: (() => void) | undefined;
  className?: string | undefined;
}

/**
 * 显示当前范围的入口。默认外观显示图标、名称、可选上下文与下拉角标；compact
 * 外观显示可选图标和宿主提供的短名称，不渲染上下文副行或下拉角标。
 *
 * **不限于 header，也不绑定弹层**：放在 header、侧栏、设置页都可以；点了之后
 * 是弹出 `ShellScopePanel`、跳到一个页面，还是什么都不做，由调用方决定。按钮与
 * 面板各自独立，按需组合。compact 只调整入口外观，不持有范围数据或切换逻辑。
 *
 * 叫 Scope 不叫 Tenant 的原因见 `ShellScopePanel`：范围最常见是租户 / 工作空间，
 * 也可以是业务域、项目、环境，由调用方决定，组件只管这个形状。
 *
 * forwardRef + props 透传是给 Base UI `PopoverTrigger render` 用的，跟
 * `ShellIconButton` 同一个理由：不透传则弹层永远打不开。
 */
export const ShellScopeButton = React.forwardRef<
  HTMLButtonElement,
  Readonly<ShellScopeButtonProps>
>(function ShellScopeButton(
  {
    appearance = "default",
    icon,
    label,
    labelTooltip,
    contextLabel,
    logoSrc,
    ariaLabel,
    active = false,
    caret = true,
    onClick,
    ...rest
  },
  ref,
) {
  const { className, ...passthrough } = rest as ShellScopeButtonProps & {
    className?: string;
  };
  const button = (
    <Button
      ref={ref}
      variant="ghost"
      size="default"
      title={labelTooltip ? undefined : ariaLabel}
      aria-label={ariaLabel}
      aria-expanded={active}
      onClick={onClick}
      className={cn(
        // The full trigger follows the intrinsic width of the supplied scope names.
        appearance === "compact"
          ? "h-icon-xl min-w-0 max-w-media-3xl justify-start gap-xs px-xs py-0 text-muted-foreground hover:text-foreground"
          : "h-icon-xl min-w-(--spacing-icon-xl) justify-start gap-(--vx-spacing) px-[calc(var(--vx-spacing)*2)] py-0 text-muted-foreground hover:text-foreground",
        // Opening the menu changes tone without displacing adjacent header tools.
        active && "bg-accent text-foreground",
        className,
      )}
      {...passthrough}
    >
      {logoSrc ? (
        <Avatar key={logoSrc} className="size-icon-sm shrink-0 rounded-sm">
          <AvatarImage src={logoSrc} alt="" />
          <AvatarFallback className="rounded-sm">
            <Icon name={icon ?? "buildings"} className="size-full" />
          </AvatarFallback>
        </Avatar>
      ) : icon ? (
        <Icon name={icon} size="sm" className="shrink-0" />
      ) : null}
      <span
        className={cn(
          "flex items-baseline gap-xs text-left text-label-lg",
          appearance === "compact" && "min-w-0 flex-1",
        )}
      >
        <span
          data-slot="scope-primary"
          className={cn(
            "font-medium text-foreground",
            appearance === "compact" && "truncate",
          )}
        >
          {label}
        </span>
        {appearance !== "compact" && contextLabel ? (
          <span
            data-slot="scope-secondary"
            className="text-body-small font-normal text-muted-foreground"
          >
            / {contextLabel}
          </span>
        ) : null}
      </span>
      {appearance !== "compact" && caret ? (
        <Icon name="chevron-down" size="xs" className="shrink-0" />
      ) : null}
    </Button>
  );
  return labelTooltip ? (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger render={button} />
        <TooltipContent>{labelTooltip}</TooltipContent>
      </Tooltip>
    </TooltipProvider>
  ) : (
    button
  );
});

ShellScopeButton.displayName = "ShellScopeButton";

/** Generic resource summary anatomy; hosts supply identity, data, sections and destinations. */
export interface ShellResourcePanelProps {
  header: ShellPanelHeaderProps;
  resources: readonly ShellPanelMeterRowProps[];
  resourcesTitle?: ReactNode;
  /** Optional host section, e.g. a management summary. No platform data or routes are owned here. */
  summary?: ReactNode;
  actions?: ReactNode;
  className?: string;
}

function ShellResourcePanelBody({
  header,
  resources,
  resourcesTitle,
  summary,
  actions,
}: ShellResourcePanelProps) {
  return (
    <>
      <ShellPanelHeader {...header} />
      {resources.length > 0 ? (
        <ShellPanelSection title={resourcesTitle}>
          {resources.map((resource, index) => (
            <ShellPanelMeterRow
              key={index}
              {...resource}
              detailsMode={resource.detailsMode ?? "tooltip"}
            />
          ))}
        </ShellPanelSection>
      ) : null}
      {summary}
      {actions ? <ShellPanelSection>{actions}</ShellPanelSection> : null}
    </>
  );
}

export function ShellResourcePanel(props: ShellResourcePanelProps) {
  return (
    <ShellPanelSurface data-slot="resource-panel" className={props.className}>
      <ShellResourcePanelBody {...props} />
    </ShellPanelSurface>
  );
}

export interface ShellResourceMenuProps
  extends ShellResourcePanelProps, ShellPanelControl {
  /** Inline subpage replaces summary without creating a nested popover. */
  panelPage?: ReactNode | undefined;
  trigger: ShellScopeButtonProps;
}

/** Trigger and summary use the same presentation as the standalone panel. */
export function ShellResourceMenu({
  trigger,
  open: controlledOpen,
  defaultOpen,
  onOpenChange,
  panelPage,
  ...props
}: ShellResourceMenuProps) {
  const [open, setOpen] = useShellPanelControl({
    open: controlledOpen,
    defaultOpen,
    onOpenChange,
  });
  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger
        render={
          <ShellScopeButton
            {...trigger}
            logoSrc={undefined}
            icon={
              trigger.icon ??
              (trigger.appearance === "compact" ? undefined : "buildings")
            }
            active={open}
          />
        }
      />
      <ShellPanelContent
        aria-label={trigger.ariaLabel}
        align="start"
        className={props.className}
        onClick={(event) => {
          const target = (event.target as Element).closest("a,button");
          if (
            !panelPage &&
            target &&
            !target.hasAttribute("aria-haspopup") &&
            !target.hasAttribute("data-panel-page-trigger")
          )
            setOpen(false);
        }}
      >
        {panelPage ?? <ShellResourcePanelBody {...props} />}
      </ShellPanelContent>
    </Popover>
  );
}
