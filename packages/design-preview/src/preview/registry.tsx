"use client";
import type { IconName } from "@vxture/design-system";
import {
  useTheme,
  useContentWidth,
  tenantDefaultLogoSrc,
} from "@vxture/design-system";

/**
 * 组件清单。来源与适配、展示粒度分别记录，不承诺与最新上游逐字一致。
 * shadcn/adapted：保留上游原语或结构，适配 token/图标/样式。
 * shadcn/vxture：对应上游组件，但本地 API、变体或行为有扩展。
 * vxture/component|patterns：本地维护的组件或组合配方，不表示上游没有等效能力。
 * 逐项复核与未决事项见 docs/084-component-provenance-audit.md。
 */

import * as React from "react";
import markerPng from "./assets/marker-example.png";
import markerJpg from "./assets/marker-example.jpg";
import badgeArtwork4 from "@vxture/design-system/assets/badges/levels/level-04.svg";
import brandMark from "@vxture/design-system/assets/brand/platform/ruyin-mark.svg";
import exampleProductMark from "@vxture/design-system/assets/examples/product-mark.png";
import {
  AgentAvatar,
  agentAvatarSrc,
  PhoneNumber,
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
  ActionMenu,
  AspectRatio,
  Avatar,
  AvatarImage,
  UserAvatar,
  AvatarSilhouette,
  Calendar,
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
  SearchSelect,
  Combobox,
  ComboboxInput,
  ComboboxContent,
  ComboboxList,
  ComboboxItem,
  ComboboxEmpty,
  Empty,
  EmptyHeader,
  EmptyTitle,
  EmptyDescription,
  EmptyContent,
  Pagination,
  ConfirmDestructive,
  DestructiveButton,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut,
  ContextMenu,
  ContextMenuCheckboxItem,
  ContextMenuContent,
  ContextMenuGroup,
  ContextMenuItem,
  ContextMenuLabel,
  ContextMenuRadioGroup,
  ContextMenuRadioItem,
  ContextMenuSeparator,
  ContextMenuSub,
  ContextMenuSubContent,
  ContextMenuSubTrigger,
  ContextMenuTrigger,
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
  Progress,
  RadioGroup,
  RadioGroupItem,
  Rating,
  ScrollArea,
  Slider,
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
  Toggle,
  TOGGLE_SIZES,
  TOGGLE_VARIANTS,
  ToggleGroup,
  ToggleGroupItem,
  BUTTON_SIZES,
  type ButtonProps,
  type ButtonVariant,
  BUTTON_VARIANTS,
  Container,
  FullscreenProvider,
  Grid,
  Stack,
  AvatarFallback,
  Badge,
  BADGE_SIZES,
  BADGE_VARIANTS,
  Banner,
  BarChart,
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  Checkbox,
  Dialog,
  Drawer,
  BulkActionBar,
  DataTable,
  DialogForm,
  FieldTier,
  EmptyState,
  EntryCard,
  FilterBar,
  FilterPopover,
  type FilterValue,
  ListCard,
  ListCardGrid,
  MetricGrid,
  MetricSummary,
  HeroBanner,
  WorkspaceIllustration,
  WorkCard,
  StageProgress,
  HotFire,
  ShellPanelToolbar,
  cn,
  ConversationComposer,
  ConversationComposerActions,
  ConversationMessage,
  ConversationOperation,
  ConversationProgress,
  ConversationTranscript,
  ShellPanelContext,
  ShellPanelDock,
  type MetricGridItem,
  TableTitleCell,
  NativeSelect,
  DetailList,
  DetailRow,
  EditableRow,
  Section,
  SectionHeader,
  SectionNav,
  SegmentedControl,
  SplitViewLayout,
  ViewLayout,
  ViewHeader,
  StatusBadge,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DatePicker,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
  Icon,
  Input,
  Label,
  Popover,
  PopoverContent,
  PopoverTrigger,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  Separator,
  Skeleton,
  FileTrigger,
  Switch,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
  Textarea,
  TONES,
  Tooltip,
  TOOLTIP_VARIANTS,
  TooltipContent,
  TooltipTrigger,
  useToast,
} from "@vxture/design-system";
import {
  ShellBrand,
  ShellBrandIdentity,
  ShellDock,
  ShellFullscreenToggle,
  ShellIconButton,
  ShellFooter,
  LocaleSelectPanel,
  ShellLocaleSwitcher,
  ShellPreferencePanel,
  ShellThemeToggle,
  ShellUserMenu,
  ShellUserPanel,
} from "@vxture/design-system";
import {
  BUTTON_GROUP_ORIENTATIONS,
  ButtonGroup,
  ButtonGroupText,
  Field,
  FIELD_ORIENTATIONS,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldValue,
  INPUT_GROUP_ALIGNS,
  useInputSuggestion,
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupText,
  InputGroupTextarea,
  InputGroupInput,
  InputOTP,
  Kbd,
  KbdGroup,
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
  Spinner,
  SPINNER_SIZES,
} from "@vxture/design-system";
/* 批 R 补登记：这一批件在 admin → DS 的收敛里建起来，一直没进预览面。 */
import {
  ActionButton,
  FactList,
  LabeledValue,
  MetricListCard,
  PanelCard,
  PanelItem,
  PanelList,
  ShellBootScreen,
  ShellHeader,
  ShellHeaderActions,
  ShellLauncher,
  ShellPageContainer,
  ShellContentRegion,
  WorkbenchLayout,
  ShellResourcePanel,
  ShellResourceMenu,
  ShellPanelRow,
  ShellPanelSection,
  ShellPanelSlots,
  ShellPanelSurface,
  ShellScopePanel,
  ShellHeaderDivider,
  ShellHeaderDomain,
  ShellPlatformBrand,
  ShellAdminBadge,
  ShellProductBrand,
  ShellSearchBox,
  ShellSearchField,
  ShellSearchResults,
  ShellScrollFeedback,
  ShellToolbox,
  ShellToolboxButton,
  ShellToolboxLink,
  ShellSidebarFrame,
  ShellSidebarNav,
  ShellViewport,
  TenantIdentityInline,
  TenantIdentity,
  UserIdentityInline,
  UserIdentity,
  UserIdentityCompact,
  TenantIdentityCompact,
  ViewModeSwitch,
} from "@vxture/design-system";
import { Row } from "./kit";

export type Provenance =
  | "shadcn"
  | "adapted"
  | "vxture"
  | "component"
  | "patterns"
  /** 尚未重写、且去向是删除或迁出的件。渲染无样式是预期结果。 */
  | "pending";

/**
 * 粒度，决定进哪个大类页面。**显式标注，不从出处标签推**——标签说的是"谁做的"
 * （上游 / 我们改的 / 我们建的），跟"它是不是原子件"是两回事：`NativeSelect` 有官方对应，但它仍是一个控件；`Card` 来自上游，却是一组部件。
 *
 * 判据：`atom` = 基础控件或视觉原语（可以包含必要子件 API）；`pattern` = 由多个部件或多个
 * 控件拼成（含所有 `X.Part` 形态的件）；`pending` = 尚未重写。
 */
export type Layer = "atom" | "pattern" | "pending";

export interface Entry {
  readonly name: string;
  readonly group: string;
  readonly layer: Layer;
  /** 恰好两枚，见文件头的三类。 */
  readonly tags: readonly [Provenance, Provenance];
  /** 定制了什么。只有 vxture 类需要写。 */
  readonly deviation?: string;
  /** 待删 / 待迁出，不计入统计卡的"已完成"。 */
  readonly pending?: boolean;
  /**
   * 变体轴：轴名 → 全部取值。用于在页面上标出"这件到底有几个变体"，
   * 以及统计卡里的合计——不写就没法验证摆出来的样例是不是全的。
   *
   * 能从组件导出的运行时数组取就取（如 Button 的 BUTTON_VARIANTS），
   * 那样加一个变体不必回来改这里。
   */
  readonly axes?: readonly {
    readonly name: string;
    readonly values: readonly string[];
  }[];
  /**
   * 本条同时展示了哪些别的组件。
   *
   * 一族东西（ViewLayout / Section / SectionHeader）拆成三条各摆一次，读者反而
   * 看不出它们的层级关系——族就该一起看。但件数不能因此少算，也不能让覆盖检查
   * 以为它们没露过面，故在此声明。
   */
  readonly covers?: readonly string[];
  readonly render: () => React.ReactNode;
}

/**
 * 组件页内部的分组顺序。大类见 `./sections`——那一层决定进哪个页面，这一层只决定
 * 在页面里的先后。
 */
export const GROUPS = [
  "表单",
  "展示",
  "导航",
  "浮层",
  "反馈",
  "图案",
  "模板",
] as const;

export const ENTRIES: readonly Entry[] = [
  {
    name: "Combobox",
    covers: ["SearchSelect"],
    layer: "pattern",
    group: "表单",
    tags: ["shadcn", "vxture"],
    deviation:
      "Base UI Combobox 官方组合式 API，弹层至少与输入组同宽，长选项可撑宽。SearchSelect 为既有调用的兼容配方。",
    render: () => (
      <div className="flex w-full flex-col gap-md">
        {[
          {
            label: "选择技术",
            placeholder: "搜索技术",
            items: ["React", "Vue", "Svelte"],
          },
          {
            label: "选择渲染模式",
            placeholder: "渲染模式",
            items: [
              "客户端渲染",
              "服务端渲染与按需加载交互组件，预取数据并缓存首屏内容",
            ],
            className: "w-media-3xl",
          },
        ].map(({ label, placeholder, items, className }) => (
          <Combobox key={label} items={items}>
            <ComboboxInput
              aria-label={label}
              placeholder={placeholder}
              className={className}
            />
            <ComboboxContent>
              <ComboboxEmpty>无匹配结果</ComboboxEmpty>
              <ComboboxList>
                {(item: string) => (
                  <ComboboxItem key={item} value={item}>
                    {item}
                  </ComboboxItem>
                )}
              </ComboboxList>
            </ComboboxContent>
          </Combobox>
        ))}
        <div id="c-SearchSelect">
          <ComboboxDemo />
        </div>
      </div>
    ),
  },
  {
    name: "Empty",
    layer: "pattern",
    group: "反馈",
    tags: ["shadcn", "adapted"],
    render: () => (
      <Empty>
        <EmptyHeader>
          <EmptyTitle>暂无内容</EmptyTitle>
          <EmptyDescription>创建第一项后将在此显示。</EmptyDescription>
        </EmptyHeader>
        <EmptyContent>
          <Button>创建</Button>
        </EmptyContent>
      </Empty>
    ),
  },
  {
    name: "ShellHeaderParts",
    covers: ["HeaderSuperscript", "HeaderBrandVisuals"],
    layer: "pattern",
    group: "图案",
    tags: ["vxture", "patterns"],
    deviation:
      "平台管理顶栏以 ADMIN 标签标识运营管理域，分隔线后显示当前域名。",
    render: () => <ShellHeaderPartsDemo />,
  },
  /* ── 表单 ───────────────────────────────────────────────── */
  {
    name: "Button",
    layer: "atom",
    group: "表单",
    tags: ["shadcn", "vxture"],
    deviation:
      "沿用 shadcn Base UI Button/render/cva 结构；扩展 DS 五档尺寸、destructive-strong 及 confirmExempt 类型契约。不是未修改 API 的上游原版。",
    axes: [
      { name: "variant", values: [...BUTTON_VARIANTS] },
      { name: "size", values: [...BUTTON_SIZES] },
    ],
    render: () => (
      <>
        {BUTTON_VARIANTS.map((v) => (
          <Row specification key={v} label={v}>
            {/* 档位由数组驱动：声明了几档就摆几个，样例数不会再和轴对不上。 */}
            {BUTTON_SIZES.map((size) =>
              size.startsWith("icon") ? (
                <Button
                  key={size}
                  {...galleryVariant(v)}
                  size={size}
                  aria-label={size}
                  title={size}
                >
                  <Icon name="plus" />
                </Button>
              ) : (
                <Button
                  key={size}
                  {...galleryVariant(v)}
                  size={size}
                  title={size}
                >
                  {size}
                </Button>
              ),
            )}
            <Button {...galleryVariant(v)} disabled title="disabled">
              禁用
            </Button>
          </Row>
        ))}
      </>
    ),
  },
  {
    name: "Input",
    layer: "atom",
    group: "表单",
    tags: ["shadcn", "adapted"],
    render: () => (
      <div className="flex w-full max-w-content-base-xl flex-col gap-md">
        <Input placeholder="默认" />
        <Input defaultValue="如影工作空间" aria-label="实际默认名称" />
        <InputSuggestionDemo kind="input" />
        <Input
          aria-label="输入失效示例"
          aria-invalid
          defaultValue="失效态（aria-invalid 驱动）"
        />
        <Input aria-label="禁用输入示例" disabled defaultValue="禁用" />
        <Input aria-label="选择文件" type="file" />
      </div>
    ),
  },
  {
    name: "Textarea",
    layer: "atom",
    group: "表单",
    tags: ["shadcn", "vxture"],
    deviation:
      "沿用原生 textarea，扩展 DS size 与内容自适应样式，和 Input 共用配方。",
    render: () => (
      <div className="flex w-full max-w-content-base-xl flex-col gap-md">
        <Textarea
          defaultValue="这是可直接提交的默认说明。"
          aria-label="实际默认说明"
        />
        <InputSuggestionDemo kind="textarea" />
        <Textarea
          aria-label="多行失效示例"
          aria-invalid
          defaultValue="失效态"
        />
        <Textarea aria-label="禁用多行示例" disabled defaultValue="禁用" />
      </div>
    ),
  },
  {
    name: "Label",
    layer: "atom",
    group: "表单",
    tags: ["shadcn", "adapted"],
    render: () => (
      <Row>
        <Label htmlFor="r-label">字段名</Label>
        <Input
          id="r-label"
          className="max-w-media-2xl"
          placeholder="关联控件"
        />
      </Row>
    ),
  },
  {
    name: "Checkbox",
    layer: "atom",
    group: "表单",
    tags: ["shadcn", "adapted"],
    render: () => (
      <Row>
        <span className="flex items-center gap-xs">
          <Checkbox id="r-cb1" defaultChecked />
          <Label htmlFor="r-cb1">已选中</Label>
        </span>
        <span className="flex items-center gap-xs">
          <Checkbox id="r-cb2" />
          <Label htmlFor="r-cb2">未选中</Label>
        </span>
        <span className="flex items-center gap-xs">
          <Checkbox id="r-cb4" indeterminate />
          <Label htmlFor="r-cb4">半选</Label>
        </span>
        <span className="flex items-center gap-xs">
          <Checkbox id="r-cb3" disabled defaultChecked />
          <Label htmlFor="r-cb3">禁用</Label>
        </span>
      </Row>
    ),
  },
  {
    name: "FileTrigger",
    layer: "pattern",
    group: "表单",
    /* 本地文件选择配方，来源与粒度分开记录。 */
    tags: ["vxture", "patterns"],
    deviation:
      "本地 Button + 原生文件 input 的薄封装，统一 accept/multiple、回调及重复选择同一文件；不承接上传、鉴权或业务校验。",
    render: () => (
      <Row>
        <FileTrigger accept="image/*" onSelect={() => undefined}>
          选择图片
        </FileTrigger>
        <FileTrigger variant="default" onSelect={() => undefined}>
          主按钮档
        </FileTrigger>
        <FileTrigger multiple size="default" onSelect={() => undefined}>
          多选 · 默认规格
        </FileTrigger>
        <FileTrigger disabled onSelect={() => undefined}>
          禁用
        </FileTrigger>
      </Row>
    ),
  },
  {
    name: "Rating",
    layer: "atom",
    group: "表单",
    tags: ["vxture", "component"],
    deviation:
      "本次核查的官方目录未发现同名 Rating。一个件管两态(readOnly 切只读呈现/可交互输入);语义走 radiogroup 而非一排按钮;整组只占一个 Tab 位;再点当前分即清空(调用方的分数常常可空);不做半星——半星要么把量表变成 10 档,要么在写入时悄悄取整",
    render: () => <RatingDemo />,
  },
  {
    name: "Switch",
    layer: "atom",
    group: "表单",
    tags: ["shadcn", "adapted"],
    render: () => (
      <Row>
        <span className="flex items-center gap-xs">
          <Switch id="r-sw1" defaultChecked />
          <Label htmlFor="r-sw1">开</Label>
        </span>
        <span className="flex items-center gap-xs">
          <Switch id="r-sw2" />
          <Label htmlFor="r-sw2">关</Label>
        </span>
        <span className="flex items-center gap-xs">
          <Switch id="r-sw3" disabled defaultChecked />
          <Label htmlFor="r-sw3">禁用</Label>
        </span>
      </Row>
    ),
  },
  {
    name: "Select",
    layer: "atom",
    group: "表单",
    tags: ["shadcn", "vxture"],
    deviation:
      "沿用 Base UI Select 的组合与交互，扩展 DS size/width；样式、图标、浮层使用 DS token。",
    render: () => (
      <Row>
        <Select>
          <SelectTrigger className="w-media-2xl" aria-label="选择选项">
            <SelectValue placeholder="请选择" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="a">选项 A</SelectItem>
            <SelectItem value="b">选项 B</SelectItem>
            <SelectItem value="c">选项 C</SelectItem>
          </SelectContent>
        </Select>
        <Select disabled>
          <SelectTrigger className="w-media-2xl" aria-label="选择选项">
            <SelectValue placeholder="禁用" />
          </SelectTrigger>
          <SelectContent />
        </Select>
      </Row>
    ),
  },

  {
    name: "NativeSelect",
    layer: "atom",
    group: "表单",
    tags: ["shadcn", "vxture"],
    deviation:
      "shadcn 已提供 NativeSelect；本地同为原生 select + 包装层 + 箭头，保留 DS 尺寸、htmlSize 和 wrapperClassName。与 Base UI Select 并存，不是上游缺件。",
    render: () => (
      <div className="flex w-full max-w-content-base-xl flex-col gap-md">
        <NativeSelect aria-label="原生选项" defaultValue="b">
          <option value="a">选项 A</option>
          <option value="b">选项 B</option>
          <option value="c">选项 C</option>
        </NativeSelect>
        <NativeSelect aria-label="失效原生选项" aria-invalid defaultValue="a">
          <option value="a">失效态</option>
        </NativeSelect>
        <NativeSelect aria-label="禁用原生选项" disabled defaultValue="a">
          <option value="a">禁用</option>
        </NativeSelect>
      </div>
    ),
  },
  {
    name: "SegmentedControl",
    layer: "atom",
    group: "表单",
    tags: ["vxture", "patterns"],
    deviation:
      "取代 PageSizePicker 与 ViewModeSwitch——两者形状相同，只是一个装数字一个装图标。语义用 radiogroup；选中态由本件画，不再靠调用方挂 .is-active",
    axes: [{ name: "size", values: ["sm", "md"] }],
    render: () => <SegmentedControlDemo />,
  },
  {
    name: "RadioGroup",
    layer: "atom",
    group: "表单",
    tags: ["shadcn", "adapted"],
    deviation:
      "指示点用 rounded-full 的 span 而非上游的 Circle 图标——本仓图标字典没有 circle，纯色圆点也不值得为此扩字典",
    render: () => (
      <RadioGroup defaultValue="b" className="w-full max-w-content-base-xl">
        <span className="flex items-center gap-xs">
          <RadioGroupItem value="a" id="r-rg1" />
          <Label htmlFor="r-rg1">按量计费</Label>
        </span>
        <span className="flex items-center gap-xs">
          <RadioGroupItem value="b" id="r-rg2" />
          <Label htmlFor="r-rg2">包月订阅（默认选中）</Label>
        </span>
        <span className="flex items-center gap-xs">
          <RadioGroupItem value="c" id="r-rg3" disabled />
          <Label htmlFor="r-rg3">企业专属（禁用）</Label>
        </span>
      </RadioGroup>
    ),
  },
  {
    name: "Slider",
    layer: "atom",
    group: "表单",
    tags: ["shadcn", "adapted"],
    render: () => (
      <div className="flex w-full max-w-content-base-xl flex-col gap-lg">
        <Row label="单值" stack>
          <Slider aria-label="音量" defaultValue={[40]} max={100} step={1} />
        </Row>
        <Row label="禁用" stack>
          <Slider
            aria-label="禁用音量"
            defaultValue={[65]}
            max={100}
            step={1}
            disabled
          />
        </Row>
      </div>
    ),
  },
  {
    name: "Toggle",
    layer: "atom",
    group: "表单",
    tags: ["shadcn", "vxture"],
    deviation:
      "沿用 Base UI Toggle；扩展 DS 五档尺寸及兼容别名，选中态使用统一语义色。",
    axes: [
      { name: "variant", values: [...TOGGLE_VARIANTS] },
      { name: "size", values: [...TOGGLE_SIZES] },
    ],
    render: () => (
      <>
        {TOGGLE_VARIANTS.map((variant) => (
          <Row specification key={variant} label={variant}>
            {TOGGLE_SIZES.map((size) => (
              <div
                key={size}
                className="flex shrink-0 flex-col items-center gap-xs"
              >
                <span className="text-label-small text-muted-foreground">
                  {size}
                </span>
                <Toggle
                  variant={variant}
                  size={size}
                  defaultPressed={size === "default" || size === "icon-default"}
                  aria-label={
                    size.startsWith("icon-") ? `Star ${size}` : undefined
                  }
                  title={size}
                >
                  <Icon name="star" />
                  {size.startsWith("icon-") ? null : "切换"}
                </Toggle>
              </div>
            ))}
            <Toggle variant={variant} disabled title="disabled">
              禁用
            </Toggle>
          </Row>
        ))}
      </>
    ),
  },
  {
    name: "ToggleGroup",
    layer: "pattern",
    group: "表单",
    tags: ["shadcn", "vxture"],
    deviation:
      "沿用 Base UI ToggleGroup，复用 Toggle 的 DS 尺寸/变体并由 Root 下发；不重写单选/多选交互。",
    axes: [
      { name: "variant", values: [...TOGGLE_VARIANTS] },
      { name: "size", values: [...TOGGLE_SIZES] },
    ],
    render: () => (
      <>
        <Row label="multiple · variant=default">
          <ToggleGroup multiple defaultValue={["bold"]}>
            <ToggleGroupItem value="bold" aria-label="加粗">
              加粗
            </ToggleGroupItem>
            <ToggleGroupItem value="italic" aria-label="斜体">
              斜体
            </ToggleGroupItem>
            <ToggleGroupItem value="underline" aria-label="下划线" disabled>
              下划线
            </ToggleGroupItem>
          </ToggleGroup>
        </Row>
        <Row label="single · variant=outline（variant / size 定在 Root，经 context 下发）">
          <ToggleGroup variant="outline" defaultValue={["week"]}>
            <ToggleGroupItem value="day">日</ToggleGroupItem>
            <ToggleGroupItem value="week">周</ToggleGroupItem>
            <ToggleGroupItem value="month">月</ToggleGroupItem>
          </ToggleGroup>
        </Row>
        <Row label="周期选择 · 组合模式（日 / 周 / 月 / 季 / 年）">
          <PeriodSelectionDemo />
        </Row>
        <Row
          specification
          label="尺寸档位（Root 统一下发；纯图标规格名置于控件外）"
        >
          {TOGGLE_SIZES.map((size) => (
            <div
              key={size}
              className="flex shrink-0 flex-col items-center gap-xs"
            >
              <span className="text-label-small text-muted-foreground">
                {size}
              </span>
              <ToggleGroup
                variant="outline"
                size={size}
                defaultValue={["a"]}
                aria-label={`Toggle group ${size}`}
              >
                <ToggleGroupItem
                  value="a"
                  aria-label={size.startsWith("icon-") ? "列表" : undefined}
                >
                  {size.startsWith("icon-") ? (
                    <Icon name="list-bullets" />
                  ) : (
                    "选项"
                  )}
                </ToggleGroupItem>
                <ToggleGroupItem
                  value="b"
                  aria-label={size.startsWith("icon-") ? "卡片" : undefined}
                >
                  {size.startsWith("icon-") ? (
                    <Icon name="squares-four" />
                  ) : (
                    "对照"
                  )}
                </ToggleGroupItem>
              </ToggleGroup>
            </div>
          ))}
        </Row>
      </>
    ),
  },
  {
    name: "DatePicker",
    layer: "pattern",
    group: "表单",
    tags: ["vxture", "patterns"],
    deviation:
      '上游只给组合示例（Button + Popover + Calendar），这里落成 pattern。展示格式用 Intl.DateTimeFormat("zh-CN")，不引 date-fns；再点选中日 = 清空（onValueChange 收 undefined）',
    render: () => <DatePickerDemo />,
  },

  /* ── 展示 ───────────────────────────────────────────────── */
  {
    name: "Badge",
    layer: "atom",
    group: "展示",
    tags: ["shadcn", "vxture"],
    deviation:
      "基于 shadcn Badge 的 render API；扩展 DS 注记尺寸、中性 outline 默认和 circle 圆形外观。替代 LevelMarker；数字、图标及业务颜色由调用方提供，不内置五级映射。",
    axes: [
      { name: "variant", values: [...BADGE_VARIANTS] },
      { name: "size", values: [...BADGE_SIZES] },
      { name: "shape", values: ["pill", "circle"] },
    ],
    render: () => (
      <div className="flex flex-col gap-md">
        {BADGE_SIZES.map((s) => (
          <Row specification key={s} label={`size=${s}`}>
            {BADGE_VARIANTS.map((v) => (
              <Badge key={v} variant={v} size={s}>
                {v}
              </Badge>
            ))}
            <StatusBadge tone="brand" size={s}>
              Pro
            </StatusBadge>
          </Row>
        ))}
        <Row specification label="圆形标记 · 不内置等级映射">
          {BADGE_SIZES.map((size) => (
            <Badge key={size} shape="circle" size={size} aria-label="第 1 项">
              1
            </Badge>
          ))}
          <Badge
            shape="circle"
            variant="secondary"
            role="img"
            aria-label="已完成"
          >
            <Icon name="check" size="xs" />
          </Badge>
        </Row>
        <Row>
          <Badge render={<a href="#badge">链接徽标</a>} />
        </Row>
      </div>
    ),
  },
  {
    name: "Card",
    layer: "pattern",
    group: "展示",
    tags: ["shadcn", "vxture"],
    deviation:
      "扩展 surface 参数；默认表面已改为扁平 card 语义底色，不再叠渐变，footer 使用统一分隔配方",
    axes: [{ name: "surface", values: ["soft", "base", "strong"] }],
    render: () => (
      <div className="flex w-full flex-col gap-md">
        <Card className="w-full max-w-content-base-xl">
          <CardHeader>
            <CardTitle>卡片标题（默认扁平表面）</CardTitle>
            <CardDescription>
              描述文字，用 body-small 与弱化前景色。
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-body-small text-muted-foreground">
              默认扁平表面：使用 card 语义底色与统一描边，不叠加渐变材质。
            </p>
          </CardContent>
          <CardFooter>
            <Button variant="outline">取消</Button>
            <Button>确定</Button>
          </CardFooter>
        </Card>
        <Row specification label="Card surface 兼容参数（默认视觉相同）" stack>
          <div className="grid w-full gap-md sm:grid-cols-2">
            <Card surface="soft">
              <CardHeader>
                <CardTitle>柔和表面 · soft</CardTitle>
                <CardDescription>大面积实体卡、列表卡。</CardDescription>
              </CardHeader>
            </Card>
            <Card surface="strong">
              <CardHeader>
                <CardTitle>强调表面 · strong</CardTitle>
                <CardDescription>入口卡、重点卡。</CardDescription>
              </CardHeader>
            </Card>
          </div>
        </Row>
      </div>
    ),
  },
  {
    name: "Avatar",
    layer: "atom",
    group: "展示",
    tags: ["shadcn", "vxture"],
    deviation:
      "Avatar/Image/Fallback 沿用 Base UI 与 shadcn 结构；本地扩展 AvatarSilhouette/UserAvatar 兜底组合，不将基础三件宣称为原创。",
    render: () => (
      <div className="flex flex-col gap-md">
        <Row>
          <Avatar>
            <AvatarFallback />
          </Avatar>
          <Avatar>
            <AvatarFallback>
              <AvatarSilhouette online />
            </AvatarFallback>
          </Avatar>
        </Row>
        <Row label="用户默认头像 · 在线品牌蓝 / 离线中性灰；上传头像保留原图">
          <UserAvatar online alt="在线用户默认头像" />
          <UserAvatar online={false} alt="离线用户默认头像" />
          <UserAvatar src={markerJpg.src} online alt="用户上传头像" />
        </Row>
        <Row label="默认头像完整语义配色 · 中性 / 品牌 / 信息 / 成功 / 警告 / 危险">
          {(
            [
              "neutral",
              "brand",
              "info",
              "success",
              "warning",
              "danger",
            ] as const
          ).map((tone) => (
            <UserAvatar key={tone} tone={tone} alt={tone} />
          ))}
        </Row>
        <Row label="图片标记 · PNG / JPG / SVG 满铺，无内边距">
          {[markerPng.src, markerJpg.src, brandMark.src].map((src, index) => (
            <Avatar key={src} data-slot="marker-image-example">
              <AvatarImage src={src} alt={`图片标记 ${index + 1}`} />
              <AvatarFallback />
            </Avatar>
          ))}
        </Row>
      </div>
    ),
  },
  {
    name: "Separator",
    layer: "atom",
    group: "展示",
    tags: ["shadcn", "adapted"],
    render: () => (
      <div className="flex w-full max-w-content-base-xl flex-col gap-md">
        <Separator />
        <div className="flex h-media-xs items-center gap-md">
          <span className="text-body-small">左</span>
          <Separator orientation="vertical" />
          <span className="text-body-small">右</span>
        </div>
      </div>
    ),
  },
  {
    name: "Skeleton",
    layer: "atom",
    group: "展示",
    tags: ["shadcn", "vxture"],
    deviation:
      "增 variant（line / rect / circle）与 lines——多行文本占位是列表页最常见形态",
    axes: [{ name: "variant", values: ["line", "rect", "circle"] }],
    render: () => (
      <div className="flex w-full max-w-content-base-xl flex-col gap-md">
        <Row label="variant=line（lines=3）" stack>
          <Skeleton lines={3} />
        </Row>
        <Row label="variant=rect" stack>
          <Skeleton variant="rect" height={80} />
        </Row>
        <Row label="variant=circle" stack>
          <Skeleton variant="circle" />
        </Row>
      </div>
    ),
  },
  {
    name: "Accordion",
    layer: "pattern",
    group: "展示",
    tags: ["shadcn", "adapted"],
    deviation:
      "条目分隔走虚线发丝线（分行语义）；上游的展开高度动画依赖本仓未注册的 accordion keyframes，刻意省略，箭头旋转保留",
    render: () => (
      <Accordion defaultValue={["a"]} className="w-full max-w-content-base-xl">
        <AccordionItem value="a">
          <AccordionTrigger>配额是怎么计算的？</AccordionTrigger>
          <AccordionContent>
            按订阅档位内含量 + 弹性池叠加计算，月底出账。
          </AccordionContent>
        </AccordionItem>
        <AccordionItem value="b">
          <AccordionTrigger>可以中途升级套餐吗？</AccordionTrigger>
          <AccordionContent>可以，差价按剩余天数折算。</AccordionContent>
        </AccordionItem>
        <AccordionItem value="c">
          <AccordionTrigger>发票何时开具？</AccordionTrigger>
          <AccordionContent>出账后三个工作日内开具并送达。</AccordionContent>
        </AccordionItem>
      </Accordion>
    ),
  },
  {
    name: "Collapsible",
    layer: "atom",
    group: "展示",
    tags: ["shadcn", "adapted"],
    render: () => <CollapsibleDemo />,
  },
  {
    name: "ScrollArea",
    layer: "atom",
    group: "展示",
    tags: ["shadcn", "adapted"],
    deviation:
      "Viewport 不挂上游的 rounded-[inherit]（任意值语法被禁），圆角裁切由 Root 的 overflow-hidden 承担",
    render: () => (
      <ScrollArea className="h-media-2xl w-media-3xl rounded-md border border-border">
        <div className="flex flex-col gap-xs p-sm">
          {Array.from({ length: 20 }, (_, i) => (
            <span key={i} className="text-body-small text-muted-foreground">
              审计记录 #{String(i + 1).padStart(2, "0")}
            </span>
          ))}
        </div>
      </ScrollArea>
    ),
  },
  {
    name: "AspectRatio",
    layer: "atom",
    group: "展示",
    tags: ["shadcn", "adapted"],
    render: () => (
      <div className="w-full max-w-content-base-xl">
        <AspectRatio
          ratio={16 / 9}
          className="flex items-center justify-center rounded-md bg-accent"
        >
          <span className="text-body-small text-muted-foreground">16 : 9</span>
        </AspectRatio>
      </div>
    ),
  },
  {
    name: "Table",
    layer: "pattern",
    group: "展示",
    tags: ["shadcn", "vxture"],
    covers: [
      "TableHeader",
      "TableBody",
      "TableFooter",
      "TableHead",
      "TableRow",
      "TableCell",
      "TableCaption",
    ],
    deviation:
      "表头居中、内容按类型对齐，金额使用 numeric；固定功能列通过 columnRole 复用 64/128px token。视觉语法对齐 DataTable 的透明模式：无容器卡、表头下实线、行间虚线、首末列内边距归零；footer 用虚线上边框替换上游的 bg-muted/50。与 DataTable 分工：那件管三态/排序/选择，本族只管 markup",
    render: () => (
      <Table className="max-w-content-base-xl">
        <TableCaption>近期发票（data-state=selected 行为选中态）</TableCaption>
        <TableHeader>
          <TableRow>
            <TableHead>发票号</TableHead>
            <TableHead>状态</TableHead>
            <TableHead>金额</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableRow>
            <TableCell>INV-0301</TableCell>
            <TableCell align="center">
              <StatusBadge tone="success">已支付</StatusBadge>
            </TableCell>
            <TableCell align="numeric">¥ 2,500</TableCell>
          </TableRow>
          <TableRow data-state="selected">
            <TableCell>INV-0302</TableCell>
            <TableCell align="center">
              <StatusBadge tone="success">已支付</StatusBadge>
            </TableCell>
            <TableCell align="numeric">¥ 1,800</TableCell>
          </TableRow>
          <TableRow>
            <TableCell>INV-0303</TableCell>
            <TableCell align="center">
              <StatusBadge tone="warning">待支付</StatusBadge>
            </TableCell>
            <TableCell align="numeric">¥ 950</TableCell>
          </TableRow>
        </TableBody>
        <TableFooter>
          <TableRow>
            <TableCell colSpan={2}>合计</TableCell>
            <TableCell align="numeric">¥ 5,250</TableCell>
          </TableRow>
        </TableFooter>
      </Table>
    ),
  },
  {
    name: "Calendar",
    layer: "atom",
    group: "展示",
    tags: ["shadcn", "adapted"],
    axes: [{ name: "mode", values: ["single", "range"] }],
    deviation:
      "基础日历部件：复用 react-day-picker v10，提供单日与区间选择；DS 适配 token、图标与状态。DatePicker 只组合此日历，不实现第二套日历。",
    render: () => <CalendarDemo />,
  },

  /* ── 导航 ───────────────────────────────────────────────── */
  {
    name: "Tabs",
    layer: "pattern",
    group: "导航",
    tags: ["shadcn", "vxture"],
    deviation: "沿用 Base UI Tabs 的选项卡交互与部件，扩展 DS 尺寸上下文。",
    render: () => (
      <Tabs defaultValue="a" className="w-full max-w-content-base-xl">
        <TabsList>
          <TabsTrigger value="a">概览</TabsTrigger>
          <TabsTrigger value="b">配额</TabsTrigger>
          <TabsTrigger value="c" disabled>
            禁用
          </TabsTrigger>
        </TabsList>
        <TabsContent value="a">
          <p className="text-body-small text-muted-foreground">概览内容。</p>
        </TabsContent>
        <TabsContent value="b">
          <p className="text-body-small text-muted-foreground">配额内容。</p>
        </TabsContent>
      </Tabs>
    ),
  },
  {
    name: "Breadcrumb",
    layer: "pattern",
    group: "导航",
    tags: ["shadcn", "adapted"],
    render: () => (
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink href="#">控制台</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbLink href="#">能力模块</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>模型接入</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>
    ),
  },
  {
    name: "Pagination",
    covers: ["DataPagination"],
    layer: "pattern",
    group: "导航",
    tags: ["shadcn", "vxture"],
    deviation:
      "统一分页入口。示例演示表格翻页和每页条数，URL 分页可在同一组件内使用原生链接。",
    render: () => <PaginationDemo />,
  },

  /* ── 浮层 ───────────────────────────────────────────────── */
  {
    name: "Dialog",
    layer: "pattern",
    group: "浮层",
    tags: ["shadcn", "vxture"],
    deviation:
      "沿用 Base UI Dialog 的模态、焦点和关闭机制；Content 扩展 width/position。",
    render: () => (
      <Row>
        <Dialog>
          <DialogTrigger
            render={<Button variant="outline">打开 Dialog</Button>}
          />
          <DialogContent>
            <DialogHeader>
              <DialogTitle>确认操作</DialogTitle>
              <DialogDescription>
                这个动作会影响所有已挂载的能力模块。
              </DialogDescription>
            </DialogHeader>
            <DialogFooter>
              <Button variant="outline">取消</Button>
              {/* 落锤档：确认对话框的提交用 destructive-strong（03 §3），
                  原写 destructive 是挡位用错——入口档才是淡底那一档。 */}
              <Button variant="destructive-strong">确认</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </Row>
    ),
  },
  {
    name: "Drawer",
    layer: "pattern",
    group: "浮层",
    tags: ["shadcn", "vxture"],
    deviation:
      "对应上游Sheet；默认panel-md512px，紧凑panel-sm448px、宽内容panel-lg672px，均受视口宽度限制。受控API，页眉页脚结构固定。",
    axes: [{ name: "side", values: ["right", "left"] }],
    render: () => <DrawerDemo />,
  },
  {
    name: "DropdownMenu",
    layer: "pattern",
    group: "浮层",
    tags: ["shadcn", "vxture"],
    deviation:
      "沿用 Base UI DropdownMenu；扩展浮层宽度、统一菜单条目配方与图标间距。",
    render: () => <DropdownMenuDemo />,
  },
  {
    name: "Popover",
    layer: "pattern",
    group: "浮层",
    tags: ["shadcn", "vxture"],
    deviation: "沿用 Base UI Popover；扩展 DS 宽度档，焦点与关闭交给原语。",
    render: () => (
      <Row>
        <Popover>
          <PopoverTrigger render={<Button variant="outline">Popover</Button>} />
          <PopoverContent>
            <p className="text-body-small text-foreground">
              定位与碰撞处理由 Base UI 承担。
            </p>
          </PopoverContent>
        </Popover>
      </Row>
    ),
  },
  {
    name: "Tooltip",
    layer: "atom",
    group: "浮层",
    tags: ["shadcn", "vxture"],
    deviation:
      "沿用 Base UI Tooltip；保留 DS 自有 variant/surface，非仅替换 token。",
    axes: [{ name: "variant", values: [...TOOLTIP_VARIANTS] }],
    render: () => (
      <Row specification label="Tooltip variant">
        {TOOLTIP_VARIANTS.map((v) => (
          <Tooltip key={v}>
            <TooltipTrigger
              render={<Button variant="outline">悬停看提示（{v}）</Button>}
            />
            <TooltipContent variant={v}>variant={v} 的提示文本</TooltipContent>
          </Tooltip>
        ))}
      </Row>
    ),
  },
  {
    name: "AlertDialog",
    layer: "pattern",
    group: "浮层",
    tags: ["shadcn", "vxture"],
    deviation:
      "沿用 Base UI AlertDialog 的确认语义；扩展位置参数，按钮复用 DS 配方。",
    render: () => <WorkspaceDeletionDemo />,
  },
  {
    name: "ConfirmDestructive",
    layer: "pattern",
    group: "浮层",
    tags: ["vxture", "patterns"],
    deviation:
      "把 03 §3「真正的拦截交给二次确认」与 05 §46 的确认文案三件套变成必填参数：verb / target / consequence / preconditions。标题「{verb}{target}？」与确认钮文案由 verb 生成，写不出「确定」这种没有动词的按钮；前置条件带 met 而不只是文案，未满足即禁用确认钮并标出是哪条没过",
    render: () => <ConfirmDestructiveDemo />,
  },
  {
    name: "DestructiveButton",
    layer: "pattern",
    group: "浮层",
    tags: ["vxture", "patterns"],
    covers: ["ConfirmDestructive"],
    deviation:
      "Button + ConfirmDestructive 的固定组合；Button 使用 Base UI，确认生命周期由此配方管理。异步失败不关闭，pending 时拒绝重复提交与关闭。",
    render: () => <ConfirmDestructiveDemo />,
  },
  {
    name: "ConfirmStepUp",
    layer: "pattern",
    group: "浮层",
    tags: ["vxture", "patterns"],
    covers: ["ConfirmDestructive"],
    deviation:
      "不是新件,是 ConfirmDestructive 的一种调用形态:确认之后还有一道 step-up(admin 删角色)。DS 不建模 step-up——TOTP 是产品的认证策略;接缝就是 onConfirm 返回的 Promise,谁 resolve 它是调用方的事。摆在这里是为了验两层 radix 模态叠加时的焦点陷阱,那是 DS 的活",
    render: () => <ConfirmStepUpDemo />,
  },
  {
    name: "HoverCard",
    layer: "pattern",
    group: "浮层",
    tags: ["shadcn", "adapted"],
    render: () => (
      <Row>
        <HoverCard>
          <HoverCardTrigger render={<Button variant="link">@vxture</Button>} />
          <HoverCardContent>
            <div className="flex flex-col gap-2xs">
              <span className="text-label-lg">Vxture 平台</span>
              <span className="text-body-small text-muted-foreground">
                悬停出预览面。只对指针设备生效，关键信息不能只放这里。
              </span>
            </div>
          </HoverCardContent>
        </HoverCard>
      </Row>
    ),
  },
  {
    name: "ContextMenu",
    layer: "pattern",
    group: "浮层",
    tags: ["shadcn", "vxture"],
    deviation:
      "沿用 Base UI ContextMenu；扩展浮层宽度，与 DropdownMenu 共用条目配方。",
    render: () => <ContextMenuDemo />,
  },
  {
    name: "Command",
    layer: "pattern",
    group: "浮层",
    tags: ["shadcn", "vxture"],
    covers: ["CommandDialog"],
    deviation:
      "CommandDialog 复用本仓 Dialog（遮罩/动效/Esc 不重写）；条目状态属性是 cmdk 的 data-selected/data-disabled 带值形态，非 Base UI 的 data-state",
    render: () => <CommandDemo />,
  },

  /* ── 反馈 ───────────────────────────────────────────────── */
  {
    name: "Toast",
    layer: "pattern",
    group: "反馈",
    tags: ["shadcn", "vxture"],
    deviation:
      "整套 API 自有：上游现行方案是 sonner，迁移要动产品侧 16 处 useToast，需单独立项。tone 已收敛到共用六档；neutral 默认无图标，其余五档保留语义图标",
    axes: [{ name: "tone", values: [...TONES] }],
    render: () => <ToastDemo />,
  },

  {
    name: "Banner",
    layer: "pattern",
    group: "反馈",
    tags: ["vxture", "patterns"],
    deviation:
      "与 Toast 分工：Toast 说刚才那一下成了没有，说完就走；Banner 说这个页面现在处于什么状态，状态还在就一直在。tone 使用共用六档；neutral 默认无图标，其余五档图标由语气决定",
    axes: [{ name: "tone", values: [...TONES] }],
    render: () => <BannerDemo />,
  },
  {
    name: "Progress",
    layer: "atom",
    group: "反馈",
    tags: ["shadcn", "adapted"],
    deviation:
      "轨道语法对齐 TokenCounter（bg-accent 轨道 + rounded-4xl），不用上游的 bg-primary/20——同一形状在 DS 内只有一套画法",
    render: () => (
      <div className="flex w-full max-w-content-base-xl flex-col gap-lg">
        {[13, 66, 88].map((value) => (
          <Row key={value} label={`value=${value}`} stack>
            <Progress value={value} aria-label={`进度 ${value}%`} />
          </Row>
        ))}
      </div>
    ),
  },

  /* ── 图案（完全自建）─────────────────────────────────────── */
  {
    name: "EntryCard",
    layer: "pattern",
    group: "图案",
    tags: ["vxture", "patterns"],
    deviation:
      "功能入口，整张卡导航到对应模块。图标放在品牌浅底上，标题下可说明模块用途。",
    axes: [{ name: "meta", values: ["with", "without"] }],
    render: () => (
      <div className="grid w-full gap-md sm:grid-cols-2">
        <EntryCard
          href="#entry-card-demo"
          icon="database"
          title="模型接入"
          meta="12 个供给方"
          description="管理供给方、配额与调用审计。"
        />
        <EntryCard
          href="#entry-card-demo"
          icon="users"
          title="成员与权限"
          description="邀请成员、分配角色、审计授权变更。"
        />
      </div>
    ),
  },
  {
    name: "ListCard",
    layer: "pattern",
    group: "图案",
    tags: ["vxture", "patterns"],
    deviation:
      "同一条数据记录在清单卡片视图中的呈现。标题可打开详情，状态、行操作和底部补充信息各有固定位置。",
    render: () => (
      <ListCardGrid className="w-full">
        <ListCard
          icon="database"
          title="通道甲"
          description="ch-001 · 模型组"
          onTitleClick={() => undefined}
          status={
            <StatusBadge tone="success" dot>
              运行中
            </StatusBadge>
          }
          actions={
            <DropdownMenu>
              <DropdownMenuTrigger
                render={
                  <Button variant="ghost" size="icon-default" aria-label="操作">
                    <Icon name="more-vertical" size="lg" />
                  </Button>
                }
              />
              <DropdownMenuContent align="end">
                <DropdownMenuItem icon="edit">编辑</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          }
          meta={<span>调用 1,284,930 · P95 412ms</span>}
        />
        <ListCard
          icon="users"
          title="通道乙"
          description="ch-002 · 检索组"
          status={
            <StatusBadge tone="warning" dot>
              降级
            </StatusBadge>
          }
          meta={<span>调用 88,120 · P95 940ms</span>}
        />
      </ListCardGrid>
    ),
  },
  {
    name: "ViewHeader",
    layer: "pattern",
    group: "图案",
    tags: ["vxture", "patterns"],
    covers: ["ViewLayout", "SplitViewLayout", "Section", "SectionHeader"],
    deviation:
      "产品扫描出现频次第一（72 处文件）。删了 5 个 *ClassName 逃生口与 actions 别名——逃生口会把页头内部 DOM 变成公开契约",
    render: () => (
      <ViewHeader
        className="w-full"
        icon="squares-four"
        title="模型接入"
        description="管理供给方、配额与调用审计。"
        secondary={<StatusBadge tone="success">运行中</StatusBadge>}
        action={
          <>
            <Button variant="outline">导出</Button>
            <Button>新建</Button>
          </>
        }
      />
    ),
  },
  {
    name: "EditableRow",
    layer: "pattern",
    group: "图案",
    tags: ["vxture", "patterns"],
    deviation:
      "详情页里能改的字段行：展示态是文字，点「修改」才变成控件（owner 2026-09-05：此前用禁用的输入框当展示，整页灰字看不清；规则覆盖整个网站）。长在 DetailList 里、与只读 DetailRow 同一套名列宽与虚线；高度按控件撑住切换不跳；空值画占位；action 可整体替换默认修改/取消（如「重新认证」）；readOnly 只剩展示态；提示放在值后面",
    axes: [
      { name: "editing", values: ["view", "edit"] },
      { name: "action", values: ["default", "custom", "readOnly"] },
    ],
    render: () => (
      <DetailList className="w-full">
        <EditableRow
          icon="user"
          label="Display name"
          value="Zhang San"
          editing={false}
          labels={{ edit: "Edit", cancel: "Cancel" }}
          hint="Shown in the sidebar"
        >
          <Input defaultValue="Zhang San" className="w-full max-w-overlay-lg" />
        </EditableRow>
        <EditableRow
          icon="building"
          label="Industry"
          value=""
          editing
          labels={{ edit: "Edit", cancel: "Cancel" }}
        >
          <Input
            aria-label="Industry"
            defaultValue=""
            className="w-full max-w-overlay-lg"
          />
        </EditableRow>
        <EditableRow
          icon="building"
          label="Registered name"
          value="Vxture Ltd."
          editing={false}
          labels={{ edit: "Edit", cancel: "Cancel" }}
          action={
            <Button variant="ghost" size="default">
              Re-verify
            </Button>
          }
          hint="Verified"
        >
          <Input defaultValue="Vxture Ltd." />
        </EditableRow>
        <EditableRow
          icon="key"
          label="Tenant ID"
          value="T-2765001234"
          editing={false}
          labels={{ edit: "Edit", cancel: "Cancel" }}
          readOnly
        >
          <Input defaultValue="T-2765001234" />
        </EditableRow>
      </DetailList>
    ),
  },
  {
    name: "DetailList",
    layer: "pattern",
    group: "图案",
    tags: ["vxture", "patterns"],
    covers: ["DetailRow", "DetailPair"],
    deviation:
      "详情页的只读字段行（console 五个页面 42 行同形，admin 同形）。语义走 <dl>/<dt>/<dd>，读屏按名值对播报；label 收为 string（42/42 实据都是一句 t(...)），值走 children 以便就地拼状态标；不设 actionable 变体——遗留类名那个修饰符与是否真有操作并不对应，布局由 actions 有无推导。分隔线挂列表不挂行，末行天然无边框",
    axes: [{ name: "actions", values: ["with", "without"] }],
    render: () => (
      <DetailList className="w-full">
        <DetailRow icon="user" label="显示名称">
          Zhang San
        </DetailRow>
        <DetailRow
          icon="phone"
          label="手机号"
          actions={
            <Button variant="ghost" size="default">
              更换
            </Button>
          }
        >
          +86 138 0000 0000
          <StatusBadge tone="success">已验证</StatusBadge>
        </DetailRow>
        <DetailRow
          icon="mail"
          label="邮箱"
          actions={
            <>
              <Button variant="ghost" size="default">
                验证
              </Button>
              <Button variant="ghost" size="default">
                更换
              </Button>
            </>
          }
        >
          zhangsan@example.com
          <StatusBadge tone="warning">未验证</StatusBadge>
        </DetailRow>
        <DetailRow icon="calendar" label="注册时间">
          2026-08-04 01:33
        </DetailRow>
      </DetailList>
    ),
  },
  {
    name: "StatusBadge",
    layer: "pattern",
    group: "图案",
    tags: ["vxture", "patterns"],
    deviation:
      "在 Badge 之上加语气与圆点。tone 只表达严重度，没有 overdue / suspended 这类业务值；neutral 默认无图标，密集列表可显式使用 dot",
    axes: [{ name: "tone", values: [...TONES] }],
    render: () => (
      <>
        <Row label="六种语气">
          {TONES.map((t) => (
            <StatusBadge key={t} tone={t}>
              {t}
            </StatusBadge>
          ))}
        </Row>
        <Row label="带圆点（密集列表里不靠颜色也能分辨）">
          {TONES.map((t) => (
            <StatusBadge key={t} tone={t} dot>
              {t}
            </StatusBadge>
          ))}
        </Row>
      </>
    ),
  },
  {
    name: "EmptyState",
    layer: "pattern",
    group: "图案",
    tags: ["vxture", "patterns"],
    deviation:
      "title/description/icon/action 数据式配方；内部仅组合公开 Empty 部件，与组合式 API 共用一个实现。",
    render: () => (
      <>
        <EmptyState
          className="w-full"
          icon="list"
          title="还没有任何记录"
          description="创建第一条记录后，这里会显示它的状态与最近变更。"
          action={<Button>新建</Button>}
        />
        <EmptyState className="w-full" title="无图标形态" />
      </>
    ),
  },
  {
    name: "结构件族",
    layer: "pattern",
    group: "图案",
    tags: ["vxture", "patterns"],
    deviation:
      "ViewHeader / SectionHeader(level 2–4) / Section / ViewLayout 是一族。Heading 表达结构层级，Title 表达局部重点，Body 表达正文；三者统一 sans 字族。Title 默认16px、Body 默认14px，分别使用600 / 400字重；组件按各自角色引用默认配方；display 服务营销与首屏。一级至四级图标为 32 / 24 / 20 / 20px，三级和四级共用 icon-md，与标题和操作同排；说明单独在标题下面。",
    axes: [
      { name: "level", values: ["1(ViewHeader)", "2", "3", "4"] },
      { name: "divider", values: ["on(缺省)", "off"] },
      { name: "tone", values: ["default", "raised", "glass"] },
    ],
    render: () => (
      <ViewLayout className="w-full">
        <Row label="四级标题：单行与带描述的布局对照" stack>
          <HeadingComparison />
        </Row>
        <Row
          specification
          label="Title 三级：sm14 / default16 / lg18px（默认字体偏好）"
          stack
        >
          <div className="flex w-full flex-col gap-md">
            <SectionHeader
              family="title"
              size="lg"
              level={2}
              title="局部标题 · Title lg"
              action={<PreviewHeaderActions label="动作" />}
            />
            <SectionHeader
              family="title"
              size="default"
              level={3}
              title="局部标题 · Title default"
              action={<PreviewHeaderActions label="动作" />}
            />
            <SectionHeader
              family="title"
              size="sm"
              level={4}
              title="局部标题 · Title sm"
              action={<PreviewHeaderActions label="动作" />}
            />
            <SectionHeader
              family="title"
              size="sm"
              level={4}
              divider={false}
              title="Title sm（divider=false）"
            />
          </div>
        </Row>
        <Row
          label="Section：三种 tone（要不要从背景里托起来，不是重要程度），头部都复用 SectionHeader"
          stack
        >
          <div className="flex w-full flex-col gap-lg">
            <Section
              title="Section · default"
              description="不托起，靠留白与标题分层。绝大多数板块用这个。"
            >
              <p className="text-body-small text-muted-foreground">
                板块内容。
              </p>
            </Section>
            <Section
              tone="raised"
              level={3}
              title="Section · raised（level 3）"
              description="描边 + 卡片底色，用于需要与周围明确切开的块。"
              action={
                <Button
                  variant="destructive"
                  confirmExempt="预览面示例，不接真实动作"
                >
                  危险操作
                </Button>
              }
            >
              <p className="text-body-small text-muted-foreground">
                raised 对应视觉高度阶梯那一档，不叫
                muted——后者在色彩语义里已表示弱化。
              </p>
            </Section>
            <Section
              tone="glass"
              title="Section · glass"
              description="与 Card 同一张卡面，用在信息陈列的长页面上。"
            >
              <p className="text-body-small text-muted-foreground">
                板块内容。
              </p>
            </Section>
          </div>
        </Row>
      </ViewLayout>
    ),
  },
  {
    name: "SplitViewLayout",
    covers: ["SectionNav"],
    layer: "pattern",
    group: "图案",
    tags: ["vxture", "patterns"],
    deviation:
      "保留既有左侧分栏与按钮导航的配方对照。系统设置使用 FW 的右侧分组路由导航。",
    render: () => <SectionNavDemo />,
  },
  {
    name: "FilterBar",
    layer: "pattern",
    group: "图案",
    tags: ["vxture", "patterns"],
    deviation:
      "只管筛选控件与右侧动作。删了 title / description——板块标题只由 SectionHeader 一处产出",
    render: () => (
      <FilterBar
        className="w-full"
        actions={
          <>
            <Button variant="outline">导出</Button>
            <Button>新建</Button>
          </>
        }
      >
        <Input className="w-56" placeholder="搜索名称…" />
        <Select defaultValue="all">
          <SelectTrigger className="w-40" aria-label="状态筛选">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">全部状态</SelectItem>
            <SelectItem value="active">运行中</SelectItem>
            <SelectItem value="paused">已暂停</SelectItem>
          </SelectContent>
        </Select>
      </FilterBar>
    ),
  },
  {
    name: "FilterPopover",
    layer: "pattern",
    group: "图案",
    tags: ["vxture", "patterns"],
    deviation:
      "替代 FilterPanel（owner 2026-09-15 否掉抽屉形态）：贴着按钮弹出、非模态不遮挡；勾一下就生效，「确定」只收起；选项网格排、数字在名称后。常用维度留在工具行做下拉框，气泡只收剩下的",
    render: () => <FilterPopoverDemo />,
  },
  {
    name: "ActionMenu",
    layer: "pattern",
    group: "图案",
    tags: ["vxture", "patterns"],
    deviation:
      "数据驱动，只收 items。icon 收为 IconName 而非 ReactNode——传 node 等于把图标尺寸与颜色的决定权交回调用方。danger 项是判别联合：必须给 confirm（本件自弹 ConfirmDestructive）或写明 confirmExempt 理由，「染红」与「拦一下」是同一个决定",
    render: () => <StandardActionMenuDemo />,
  },
  {
    name: "BulkActionBar",
    layer: "pattern",
    group: "图案",
    tags: ["vxture", "patterns"],
    deviation:
      "count 为 0 时返回 null——它只在有选中项时存在。删了 primaryActions：无选中时也显示的动作属于 FilterBar",
    render: () => <BulkActionBarDemo />,
  },
  {
    name: "DataTable",
    layer: "pattern",
    group: "图案",
    tags: ["vxture", "patterns"],
    covers: ["TableTitleCell"],
    deviation:
      '三态一次定齐：加载出骨架行（撑住高度不让页面跳）、空态出 EmptyState、有数据出行。选择态受控于 selectedKeys，与 BulkActionBar 对接；表头半选走 indeterminate。透明模式：无容器卡，顶边实线/表头实线/行间虚线，首末列内边距归零与上下文对齐；footer 槽位承分页。列语法（admin 列表惯例）：选择框-序号(indexStart)-两行主列(TableTitleCell)-信息列-锁定操作列(rowActions，横向滚动钉右)。两行主列有两档排布：默认 inline（图标在左、标题加粗并截断，列表首列用它）；layout="stacked" 纵向居中、主行不加字重也不截断，用在「两条并列信息」的列上（租户名/租户码、方案数/套餐数），那里主行不是标题',
    render: () => <DataTableDemo />,
  },
  {
    name: "BarChart",
    covers: ["CategorySeriesPlot", "CategoryLayouts"],
    layer: "pattern",
    group: "图案",
    tags: ["vxture", "patterns"],
    deviation:
      "DS 首件数据可视化原语（上图下表布局的图位）：等宽柱铺满容器、组内最大值归一;柱体 bg-primary 与 Progress 填充同色（量的表达一种颜色）;零值留 bg-accent 基线刻度区分「没数据」与「没画」;横轴标签抽样显示,精确数字归下方配套的表;柱高运行时数据走内联 style（Progress 先例）;纵轴三档刻度 + 参考线长显示（解决量级：没有它同样形状可能是 1 万也可能是 100 万）;读数条默认停在峰值、悬停或键盘 ← → 切换（原来唯一的数值出口是原生 title——触屏没有、键盘不可达、读屏器拿不到）;图区是一个 tab 停靠点而不是每根柱子一个",
    render: () => <BarChartDemo />,
  },
  {
    name: "MetricGrid",
    layer: "pattern",
    group: "图案",
    tags: ["vxture", "patterns"],
    covers: ["MetricCard"],
    axes: [
      { name: "columns", values: ["2", "3", "4", "5", "6"] },
      // MetricCard 的 tone——六张示例卡各占一档，columns=6 那排一次看全。
      { name: "tone", values: [...TONES] },
    ],
    deviation:
      "卡片按语气染顶缘色条不染底：一排卡片靠色条分组，整块染色会盖过读数本身。趋势徽章挨着数字，它修饰的是数字不是卡片",
    render: () => <MetricGridDemo />,
  },
  {
    name: "MetricSummary",
    layer: "pattern",
    group: "\u56fe\u6848",
    tags: ["vxture", "patterns"],
    deviation:
      "行内统计可放入 ViewHeader 的描述区。点击数字筛选，选中项以品牌色实底和反白数字标明；只读数值、零值和未知状态分别呈现。",
    render: () => <MetricSummaryDemo />,
  },
  {
    name: "HeroBanner",
    layer: "pattern",
    group: "\u56fe\u6848",
    tags: ["vxture", "patterns"],
    deviation:
      "Host-owned copy, artwork and actions; feature and compact introductions inherit shared type and ambient surfaces.",
    render: () => (
      <Stack>
        <HeroBanner
          title="Turn plans into today's actions"
          eyebrow="Work overview"
          period="Y2026"
          description="Review your workspace and continue the next task."
          illustration={<WorkspaceIllustration />}
          actions={
            <Button nativeButton={false} render={<a href="#c-WorkCard" />}>
              Review work
            </Button>
          }
        />
        <HeroBanner
          variant="compact"
          title="Workspace overview"
          eyebrow="Compact introduction"
          description="The compact recipe keeps the same content slots."
        />
      </Stack>
    ),
  },
  {
    name: "WorkCard",
    layer: "pattern",
    group: "\u56fe\u6848",
    tags: ["vxture", "patterns"],
    deviation:
      "Work-object summary with actual link semantics, reported progress and a host-supplied status; also demonstrates a read-only completed item.",
    render: () => (
      <Stack>
        <WorkCard
          title="Prepare a weekly action plan"
          category="Local preview"
          description="Host-owned work content and navigation."
          status={{ label: "In progress", tone: "brand" }}
          updatedAt="2026-12-16T00:00:00Z"
          updatedLabel="Today"
          href="#c-StageProgress"
          openLabel="Review progress"
          progress={{
            label: "Reported progress",
            percent: 50,
            running: true,
            stages: [
              { id: "plan", label: "Plan", state: "complete" },
              { id: "review", label: "Review", state: "current" },
              { id: "done", label: "Done", state: "pending" },
            ],
          }}
        />
        <WorkCard
          title="Review the previous cycle"
          category="Read-only sample"
          status={{ label: "Done", tone: "success" }}
          updatedAt="2026-12-15T00:00:00Z"
          updatedLabel="Yesterday"
          openLabel="Open"
        />
      </Stack>
    ),
  },
  {
    name: "StageProgress",
    layer: "pattern",
    group: "\u56fe\u6848",
    tags: ["vxture", "patterns"],
    deviation:
      "Stage state and completion are reported independently by the host. Preview controls exercise pending, running and complete states.",
    render: () => <StageProgressDemo />,
  },
  {
    name: "HotFire",
    layer: "pattern",
    group: "\u5916\u58f3\u4e0e\u767b\u5f55",
    tags: ["vxture", "component"],
    deviation:
      "Shared full-color hot marker with accessible label and responsive artwork; no host-specific badge recreation.",
    render: () => (
      <Row label="Artwork marker">
        <HotFire label="Popular" />
        <span className="text-body">Featured capability</span>
      </Row>
    ),
  },
  {
    name: "ConversationPanel",
    layer: "pattern",
    group: "外壳与登录",
    tags: ["vxture", "patterns"],
    covers: ["ShellPanelFrame", "ConversationComposerActions"],
    deviation:
      "业务侧栏和协作工作台共用对话框。可在这里验证开关、宽窄切换、草稿保留和业务确认卡。",
    render: () => <ConversationPanelDemo />,
  },
  {
    name: "DialogForm",
    layer: "pattern",
    group: "图案",
    tags: ["vxture", "patterns"],
    deviation:
      "页脚由 props 描述而非 markup 槽，danger 一个开关覆盖常规/危险两种提交。字段区仍是 children——表单字段是业务形状",
    axes: [{ name: "size", values: ["sm", "md", "lg"] }],
    render: () => <DialogFormDemo />,
  },
  {
    name: "FieldTier",
    layer: "pattern",
    group: "图案",
    tags: ["vxture", "patterns"],
    deviation:
      "档位是三值枚举不是开放字符串——档一多就退化成随手分组，跨页面对不上。advanced 默认折叠：它的存在本身就是「这里你多半不用碰」的信号",
    axes: [{ name: "tier", values: ["identity", "details", "advanced"] }],
    render: () => <FieldTierDemo />,
  },

  /* ── 模板（页面级骨架，只定结构与区块占位）───────────────── */

  {
    name: "Stack",
    layer: "pattern",
    group: "布局",
    tags: ["vxture", "component"],
    covers: ["Grid", "Container"],
    axes: [
      { name: "gap", values: ["xs", "sm", "md", "lg"] },
      { name: "align", values: ["start", "center", "end", "stretch"] },
      // Grid 的 columns 是自由数值（columns?: number，1–12 类表 + 缺省回落 3），
      // 不是枚举变体，不登记为轴；样例仍摆 2/3/4 三档示意。
      { name: "size", values: ["sm", "md", "lg", "xl", "full"] },
    ],
    deviation:
      "间距与宽度已迁到 T2（gap-xs…xl / max-w-page-*），取值逐档不变但从此跟随密度轴。Container 原先读的是断点值，断点是'从这宽度换布局'不是'内容该多宽'，同值纯属巧合",
    render: () => (
      <div className="flex w-full flex-col gap-lg">
        {(["xs", "sm", "md", "lg"] as const).map((gap) => (
          <Row key={gap} label={`Stack gap=${gap}`}>
            <Stack gap={gap} className="w-full">
              <div className="rounded-md bg-accent p-sm text-body">一</div>
              <div className="rounded-md bg-accent p-sm text-body">二</div>
            </Stack>
          </Row>
        ))}
        {(["start", "center", "end", "stretch"] as const).map((align) => (
          <Row key={align} label={`Stack align=${align}`}>
            <Stack
              align={align}
              gap="sm"
              className="h-media-sm w-full rounded-md border border-dashed border-border p-sm"
            >
              <div className="rounded-md bg-accent px-sm py-2xs text-body">
                {align}
              </div>
            </Stack>
          </Row>
        ))}
        {([2, 3, 4] as const).map((columns) => (
          <Row key={columns} label={`Grid columns=${columns}`}>
            <Grid columns={columns} gap="sm" className="w-full">
              {Array.from({ length: columns }, (_, i) => (
                <div key={i} className="rounded-md bg-accent p-sm text-body">
                  {i + 1}
                </div>
              ))}
            </Grid>
          </Row>
        ))}
        {(["sm", "md", "lg", "xl", "full"] as const).map((size) => (
          <Row specification key={size} label={`Container size=${size}`}>
            <Container
              size={size}
              className="w-full rounded-md border border-dashed border-border p-sm text-body"
            >
              {size}
            </Container>
          </Row>
        ))}
      </div>
    ),
  },
  {
    // 原条目摆的是 design-ui 的 FullscreenToggle——那件已随全屏死零件退役
    // （2026-08-18 owner 批，全仓零消费）。全屏系统的存活开关是伞包的
    // ShellFullscreenToggle（website 头部在用），条目随之改摆它。
    name: "ShellFullscreenToggle",
    layer: "pattern",
    group: "布局",
    tags: ["vxture", "component"],
    axes: [{ name: "mode", values: ["pseudo", "native"] }],
    deviation:
      "全屏开关。必须包在 FullscreenProvider 里才有上下文，故此处连同 provider 一起摆",
    render: () => (
      <FullscreenProvider>
        <Row label="mode=pseudo（工作区全屏）">
          <div
            id="preview-fullscreen-target"
            className="flex w-full items-center justify-between rounded-md border border-dashed border-border p-sm"
          >
            <span className="text-body text-muted-foreground">可全屏区域</span>
            <ShellFullscreenToggle
              targetId="preview-fullscreen-target"
              mode="pseudo"
              getTargetElement={() =>
                document.getElementById("preview-fullscreen-target")
              }
            />
          </div>
        </Row>
        <Row label="mode=native（显示器全屏，Esc 退出）">
          <div
            id="preview-fullscreen-native-target"
            className="flex w-full items-center justify-between rounded-md border border-dashed border-border p-sm"
          >
            <span className="text-body text-muted-foreground">可全屏区域</span>
            <ShellFullscreenToggle
              targetId="preview-fullscreen-native-target"
              mode="native"
              getTargetElement={() =>
                document.getElementById("preview-fullscreen-native-target")
              }
            />
          </div>
        </Row>
      </FullscreenProvider>
    ),
  },
  /* AI 族 5 件（ModelBadge/TokenCounter/AIAssistantBubble/GenerationStream/PromptInput）
     已迁出 DS 归 agent-studio/varda（2026-08-18，owner 判：DS 只收通用、无业务含义
     的件——那五件说的是模型部署 / AI 会话 / token 用量）。预览面只陈列 DS 自己的东西。 */
  /* ── 外壳与登录（伞包自持的两个组合族）───────────────────── */
  {
    name: "AgentAvatar",
    layer: "pattern",
    group: "外壳与登录",
    tags: ["vxture", "patterns"],
    deviation:
      "本地智能体展示配方，接收宿主数据；图形与状态展示不意味着 DS 拥有身份、授权或产品策略。",
    render: () => (
      <Row specification label="AgentAvatar 尺寸与运行状态">
        <AgentAvatar size="sm" />
        <AgentAvatar size="lg" />
        <AgentAvatar size="xl" state="header" />
        <span className="inline-flex items-center gap-xs text-body">
          <AgentAvatar size="sm" state="working" />
          工作中
        </span>
        <span className="inline-flex items-center gap-xs text-body">
          <AgentAvatar size="sm" state="completed" />
          已完成
        </span>
        <span className="inline-flex items-center gap-xs text-body">
          <AgentAvatar size="sm" state="paused" />
          已暂停
        </span>
      </Row>
    ),
  },
  {
    name: "ShellChrome",
    covers: ["ShellBrandIdentity"],
    layer: "pattern",
    group: "外壳与登录",
    tags: ["vxture", "patterns"],
    deviation:
      "批 O 重写：图标按钮复用 Button（ghost/icon-sm，焦点环与 aria-expanded 高亮在配方层），语言面板与用户菜单改走 Popover（外点/Escape/动效由 Base UI 提供，替代手写监听），偏好面板的下拉与互斥选项复用 NativeSelect / SegmentedControl，认证标与徽章复用 StatusBadge；品牌标识走 §7 的 .vx-brand-* 基线，默认 label 为中性占位 Brand（真名不入仓）",
    render: () => <ShellChromeDemo />,
  },
  {
    // 批 D（2026-08-18）自 shell-template 的 .assistant 收编：外壳右缘停靠列
    // （console/admin 的 Varda 停靠今日共用，opera 可复用）。full 档是全屏
    // 接管（z-modal），预览页只摆 narrow / wide 两档，full 用文字注明。
    name: "ShellDock",
    layer: "pattern",
    group: "外壳与登录",
    tags: ["vxture", "patterns"],
    axes: [{ name: "mode", values: ["narrow", "wide", "full"] }],
    deviation:
      "旧停靠尺寸与全屏行为的兼容示例。新页面统一使用 ShellPanelDock，见小影与超级小影对话框。",
    render: () => (
      <Row label="mode=narrow（外壳右缘停靠列，此处限高演示）" stack>
        <div className="flex h-media-3xl w-full overflow-hidden rounded-lg border border-border">
          <div className="flex flex-1 items-center justify-center text-body-small text-muted-foreground">
            内容区（被停靠列挤压）
          </div>
          <ShellDock mode="narrow" className="h-full">
            <div className="flex flex-1 items-center justify-center text-body-small text-muted-foreground">
              停靠内容（如 VardaChat inline）
            </div>
          </ShellDock>
        </div>
      </Row>
    ),
  },
  /* AuthLogin 条目已撤（2026-08-18）：认证族迁出 DS 归 accounts——DS 只收
     通用、无业务含义的件，预览面只陈列 DS 自己的东西。 */
  /* ── 批 S：上游目录补齐 ─────────────────────────────────── */
  {
    name: "Spinner",
    layer: "atom",
    group: "反馈",
    tags: ["shadcn", "vxture"],
    deviation:
      "官方已有 Spinner。本地使用统一 Phosphor 图标和 DS 尺寸；label 控制播报或装饰语义，不引第二套图标库。",
    axes: [{ name: "size", values: SPINNER_SIZES }],
    render: () => (
      <div className="flex flex-col gap-md">
        <Row specification label="全部尺寸档">
          {SPINNER_SIZES.map((size) => (
            <Spinner key={size} size={size} />
          ))}
        </Row>
        <Row label="带播报文案（sr-only）">
          <Spinner size="md" label="正在提交" />
          <span className="text-body-small text-muted-foreground">
            role=status，读屏播报“正在提交”
          </span>
        </Row>
      </div>
    ),
  },
  {
    name: "Kbd",
    layer: "atom",
    group: "展示",
    tags: ["shadcn", "adapted"],
    covers: ["KbdGroup"],
    deviation:
      "沿用官方 Kbd/KbdGroup 结构，字体映射 DS code 等宽字族，尺寸和间距使用语义 token。",
    render: () => (
      <div className="flex flex-col gap-md">
        <Row label="单键">
          <Kbd>Esc</Kbd>
          <Kbd>Enter</Kbd>
          <Kbd>Tab</Kbd>
        </Row>
        <Row label="组合键（KbdGroup）">
          <KbdGroup>
            <Kbd>Ctrl</Kbd>
            <span className="text-body-small text-muted-foreground">+</span>
            <Kbd>K</Kbd>
          </KbdGroup>
        </Row>
      </div>
    ),
  },
  {
    name: "ButtonGroup",
    layer: "pattern",
    group: "表单",
    tags: ["shadcn", "vxture"],
    covers: ["ButtonGroupText"],
    deviation:
      "与 SegmentedControl 分工：SegmentedControl 是单选语义，ButtonGroup 是动作并排。接缝清圆角 + -ml-px 叠边 + 聚焦 z-10 抬起承上游",
    axes: [{ name: "orientation", values: BUTTON_GROUP_ORIENTATIONS }],
    render: () => (
      <div className="flex flex-col gap-md">
        <Row label="horizontal（分裂按钮）">
          <ButtonGroup>
            <Button variant="outline">保存</Button>
            <Button variant="outline" size="icon-default" aria-label="更多操作">
              <Icon name="chevron-down" size="sm" />
            </Button>
          </ButtonGroup>
        </Row>
        <Row label="带非按钮成员（ButtonGroupText）">
          <ButtonGroup>
            <ButtonGroupText>共 128 条</ButtonGroupText>
            <Button variant="outline">上一页</Button>
            <Button variant="outline">下一页</Button>
          </ButtonGroup>
        </Row>
        <Row label="vertical">
          <ButtonGroup orientation="vertical">
            <Button variant="outline">置顶</Button>
            <Button variant="outline">上移</Button>
            <Button variant="outline">下移</Button>
          </ButtonGroup>
        </Row>
      </div>
    ),
  },
  {
    name: "InputGroup",
    layer: "pattern",
    group: "表单",
    tags: ["shadcn", "vxture"],
    covers: [
      "InputGroupAddon",
      "InputGroupInput",
      "InputGroupButton",
      "InputGroupText",
      "InputGroupTextarea",
    ],
    deviation:
      "框身（描边/圆角/焦点环/失效态）整体上移到容器，经 has-[] 从内部控件上浮，焦点环包住整组；与 ButtonGroup 分工：一个输入带附属物 vs 多个动作并排",
    axes: [{ name: "align", values: INPUT_GROUP_ALIGNS }],
    render: () => (
      <div className="flex w-full max-w-panel-md flex-col gap-md">
        <Row label="前缀图标" stack>
          <InputGroup>
            <InputGroupAddon>
              <Icon name="search" size="sm" />
            </InputGroupAddon>
            <InputGroupInput placeholder="搜索…" />
          </InputGroup>
        </Row>
        <Row label="真实默认金额 · 数字为正文，单位弱化" stack>
          <InputGroup>
            <InputGroupAddon>￥</InputGroupAddon>
            <InputGroupInput
              type="number"
              inputMode="decimal"
              name="amount"
              step="0.01"
              defaultValue="1280.00"
              aria-label="金额"
              stepLabels={{ increase: "增加金额", decrease: "减少金额" }}
            />
            <InputGroupAddon align="inline-end">CNY</InputGroupAddon>
          </InputGroup>
        </Row>
        <InputSuggestionDemo kind="group" />
        <Row label="上下附属区" stack>
          <InputGroup>
            <InputGroupAddon align="block-start">
              <InputGroupText>说明</InputGroupText>
            </InputGroupAddon>
            <InputGroupTextarea aria-label="附加说明" placeholder="填写说明" />
            <InputGroupAddon align="block-end">
              <InputGroupButton>提交</InputGroupButton>
            </InputGroupAddon>
          </InputGroup>
        </Row>
        <Row label="失效态（aria-invalid 上浮到框身）" stack>
          <InputGroup>
            <InputGroupAddon>
              <Icon name="mail" size="sm" />
            </InputGroupAddon>
            <InputGroupInput
              aria-label="邮箱格式错误示例"
              aria-invalid
              defaultValue="not-an-email"
            />
          </InputGroup>
        </Row>
      </div>
    ),
  },
  {
    name: "Field",
    layer: "pattern",
    group: "表单",
    tags: ["shadcn", "vxture"],
    covers: [
      "FieldGroup",
      "FieldLabel",
      "FieldDescription",
      "FieldError",
      "FieldValue",
    ],
    deviation:
      "取上游核心子集（Set/Legend 等无实据未收；labeled 窄屏堆叠）；刻意不引 react-hook-form——UI 层零表单框架绑定，错误经 FieldError 或 aria-invalid 进来",
    axes: [{ name: "orientation", values: FIELD_ORIENTATIONS }],
    render: () => (
      <div className="flex flex-col gap-xl">
        <Row
          label="两列（lg / xl 面板的常态）：必填星号、说明收进帮助图标、长文本 span=full"
          stack
        >
          <FieldGroup columns={2} className="max-w-panel-lg">
            <Field>
              <FieldLabel
                htmlFor="fld2-id"
                required
                hint="全局唯一，创建后不可修改。"
              >
                标识
              </FieldLabel>
              <Input id="fld2-id" placeholder="例如 github.repo-reader" />
            </Field>
            <Field>
              <FieldLabel htmlFor="fld2-provider" required>
                Provider
              </FieldLabel>
              <Input id="fld2-provider" placeholder="github" />
            </Field>
            <Field>
              <FieldLabel htmlFor="fld2-title">标题</FieldLabel>
              <Input id="fld2-title" />
            </Field>
            <Field>
              <FieldLabel
                htmlFor="fld2-owner"
                hint="负责这条记录的团队或产品码。"
              >
                Owner
              </FieldLabel>
              <Input id="fld2-owner" />
            </Field>
            <Field span="full">
              <FieldLabel htmlFor="fld2-note">备注</FieldLabel>
              <Textarea id="fld2-note" rows={3} />
            </Field>
          </FieldGroup>
        </Row>
        <FieldGroup className="max-w-panel-md">
          <Field>
            <FieldLabel htmlFor="fld-name">显示名</FieldLabel>
            <Input id="fld-name" placeholder="输入显示名" />
            <FieldDescription>对外展示的名称，可随时修改。</FieldDescription>
          </Field>
          <Field data-invalid>
            <FieldLabel htmlFor="fld-email">邮箱</FieldLabel>
            <Input id="fld-email" aria-invalid defaultValue="not-an-email" />
            <FieldError>邮箱格式不正确</FieldError>
          </Field>
          <Field orientation="horizontal">
            <Switch id="fld-notify" aria-label="接收通知" />
            <FieldLabel htmlFor="fld-notify">接收通知</FieldLabel>
          </Field>
        </FieldGroup>
        {/*
         * 只读展示（owner 2026-09-25：「既是输入，也是展示」）：同一套 Field /
         * FieldLabel / FieldGroup，控件换成 FieldValue。方向（上下 / 左右）与
         * 一行几项（2 / 3）是两个独立参数，四种组合都能搭。
         */}
        <Row label="编辑 · 标签在左，内容在右（labeled，复用现有方向）" stack>
          <FieldGroup className="w-full max-w-panel-lg">
            <Field orientation="labeled" labelWidth="sm">
              <FieldLabel htmlFor="horizontal-name">名称</FieldLabel>
              <Input id="horizontal-name" defaultValue="平台运维" />
              <FieldDescription>填写对外展示的名称。</FieldDescription>
            </Field>
            <Field orientation="labeled" labelWidth="sm">
              <FieldLabel htmlFor="horizontal-note">备注</FieldLabel>
              <Textarea id="horizontal-note" placeholder="补充说明" />
            </Field>
          </FieldGroup>
        </Row>
        <Row label="展示 · 上下 · 一行两项" stack>
          <FieldGroup
            presentation="display"
            columns={2}
            className="max-w-panel-lg"
          >
            {FIELD_VALUE_SAMPLE.slice(0, 4).map(([label, value]) => (
              <Field key={label}>
                <FieldLabel>{label}</FieldLabel>
                <FieldValue>{value}</FieldValue>
              </Field>
            ))}
          </FieldGroup>
        </Row>
        <Row label="展示 · 上下 · 一行三项" stack>
          <FieldGroup presentation="display" columns={3}>
            {FIELD_VALUE_SAMPLE.map(([label, value]) => (
              <Field key={label}>
                <FieldLabel>{label}</FieldLabel>
                <FieldValue>{value}</FieldValue>
              </Field>
            ))}
          </FieldGroup>
        </Row>
        <Row label="展示 · 左右 · 一行两项" stack>
          <FieldGroup presentation="display" columns={2}>
            {FIELD_VALUE_SAMPLE.slice(0, 4).map(([label, value]) => (
              <Field key={label} orientation="labeled" labelWidth="sm">
                <FieldLabel>{label}</FieldLabel>
                <FieldValue>{value}</FieldValue>
              </Field>
            ))}
          </FieldGroup>
        </Row>
        <Row label="展示 · 左右 · 一行三项" stack>
          <FieldGroup presentation="display" columns={3}>
            {FIELD_VALUE_SAMPLE.map(([label, value]) => (
              <Field key={label} orientation="labeled" labelWidth="sm">
                <FieldLabel>{label}</FieldLabel>
                <FieldValue>{value}</FieldValue>
              </Field>
            ))}
          </FieldGroup>
        </Row>
        <Row
          label="展示 · 左右 · 长文本占满整行（span=full）、空值显示 —"
          stack
        >
          <FieldGroup presentation="display" columns={2}>
            <Field orientation="labeled" labelWidth="sm">
              <FieldLabel>负责人</FieldLabel>
              <FieldValue>{""}</FieldValue>
            </Field>
            <Field orientation="labeled" labelWidth="sm">
              <FieldLabel>标签</FieldLabel>
              <FieldValue>生产 · 华东</FieldValue>
            </Field>
            <Field orientation="labeled" labelWidth="sm" span="full">
              <FieldLabel>备注</FieldLabel>
              <FieldValue>
                该工作空间承载平台运维相关的全部资源，包括监控、告警、日志与值班排班；变更需经值班负责人审批。
              </FieldValue>
            </Field>
          </FieldGroup>
        </Row>
        <Row label="编辑与展示混排 · 左右：只读行与输入行对齐" stack>
          <FieldGroup presentation="display" className="max-w-panel-md">
            <Field orientation="labeled" labelWidth="sm">
              <FieldLabel>标识</FieldLabel>
              <FieldValue>ws-ops-001</FieldValue>
            </Field>
            <Field orientation="labeled" labelWidth="sm">
              <FieldLabel htmlFor="fld-mix-name">名称</FieldLabel>
              <Input id="fld-mix-name" defaultValue="平台运维" />
            </Field>
            <Field orientation="labeled" labelWidth="sm">
              <FieldLabel>创建时间</FieldLabel>
              <FieldValue>2026-09-01 10:24</FieldValue>
            </Field>
          </FieldGroup>
        </Row>
      </div>
    ),
  },
  {
    name: "InputOTP",
    layer: "pattern",
    group: "表单",
    tags: ["shadcn", "vxture"],
    covers: ["InputOTPGroup", "InputOTPSlot", "InputOTPSeparator"],
    deviation:
      "统一验证码配方：只传maxLength，6位自动3–3、8位自动4–4。独立方格统一56px，空间不足时等比缩小，数字使用 Display sm；不再开放md/lg和joined/separate产品样式轴。Group/Slot/Separator保留底层组合能力。",
    render: () => <InputOTPDemo />,
  },
  {
    name: "Resizable",
    layer: "pattern",
    group: "展示",
    tags: ["shadcn", "vxture"],
    covers: ["ResizablePanelGroup", "ResizablePanel", "ResizableHandle"],
    deviation:
      "底层 react-resizable-panels v4（Group/Panel/Separator，与 shadcn 文档的 v2 不同代，类名按 v4 钩子重写）；分隔线走发丝线语义；与 SplitViewLayout 分工：定宽双栏归 layout，可拖分栏是控件",
    render: () => (
      <div className="h-row-4xl w-full max-w-content-narrow-lg">
        <ResizablePanelGroup>
          <ResizablePanel defaultSize="40%" minSize="20%">
            <div className="flex h-full items-center justify-center text-body-small text-muted-foreground">
              导航栏
            </div>
          </ResizablePanel>
          <ResizableHandle withHandle />
          <ResizablePanel>
            <div className="flex h-full items-center justify-center text-body-small text-muted-foreground">
              内容区
            </div>
          </ResizablePanel>
        </ResizablePanelGroup>
      </div>
    ),
  },
  /* ── 批 R 补登记 ─────────────────────────────────────────────
   * 以下各件在 admin → DS 的收敛过程里建起来，当时只顾着让产品页面跑通，
   * 没回来登记，于是"改了也没人看得见"。这一批一次补齐。 */
  {
    name: "ActionButton",
    layer: "pattern",
    group: "表单",
    tags: ["vxture", "component"],
    deviation:
      "Button 的固定形状之一：图标 + 文字。单独成件是因为表格行动作区几十处都在重复同一串 <Icon/> + 文案，抄漏一次就少个图标；iconFallback 兜住图标名拼错的情况，不至于渲染出一个空格",
    render: () => <ActionButtonDemo />,
  },
  {
    name: "FactList",
    layer: "pattern",
    group: "展示",
    tags: ["vxture", "patterns"],
    covers: ["LabeledValue"],
    deviation:
      "紧凑事实行：标签和值使用同档正文，标签弱化、值强调；固定列对齐与轻分隔，可选图标。LabeledValue 是上下排列的单条事实，不使用指标大字。",
    render: () => <FactListDemo />,
  },
  {
    name: "MetricListCard",
    layer: "pattern",
    group: "展示",
    tags: ["vxture", "patterns"],
    deviation:
      "从 admin 四处重复的「标题 + 若干指标 + 底部动作」卡片里提炼。metrics 是数组不是固定三格，卡与卡之间指标数不同也能对齐；note 槽单独留出来，避免调用方把说明文字塞进 description 后与标题挤在一行",
    render: () => <MetricListCardDemo />,
  },
  {
    name: "PanelCard",
    layer: "pattern",
    group: "展示",
    tags: ["vxture", "patterns"],
    covers: ["PanelItem", "PanelList"],
    deviation:
      "三件一族，拆开看不出层级：PanelCard 是带标题的容器，PanelList 是里面的列，PanelItem 是列中一行（lead / main / trail 三槽）。PanelList 自带 empty 槽——列为空时该显示什么是列的事，不该由每个调用方在外面写三元",
    render: () => <PanelCardDemo />,
  },
  {
    name: "ViewModeSwitch",
    layer: "pattern",
    group: "导航",
    tags: ["vxture", "component"],
    deviation:
      "列表/卡片便捷接口，内部复用 SegmentedControl，统一joined直角接缝。cardsDisabledReason 传了就把卡片档禁用并给出理由——卡片视图退役期间入口要保留可见（否则用户以为功能没了），但点不动且说得出为什么",
    render: () => <ViewModeSwitchDemo />,
  },
  {
    name: "PhoneNumber",
    layer: "pattern",
    group: "数据展示",
    tags: ["vxture", "component"],
    deviation:
      "本地电话号码展示与格式化组件，接收区号/号码；不负责验证手机号、查询账户或发起平台请求。",
    render: () => (
      <Row>
        <PhoneNumber callingCode="+86" number="188 8888 8888" />
        <PhoneNumber callingCode="+1" number="415 555 2671" />
        <PhoneNumber number="188****8888" />
      </Row>
    ),
  },
  {
    name: "ShellHeaderActions",
    layer: "pattern",
    group: "布局",
    tags: ["vxture", "component"],
    deviation: "统一顶栏独立工具组的间距，窄屏自动收紧。",
    render: () => (
      <ShellHeaderActions>
        <span>工具组</span>
        <span>用户</span>
      </ShellHeaderActions>
    ),
  },
  {
    name: "WorkbenchLayout",
    layer: "pattern",
    group: "\u5e03\u5c40",
    tags: ["vxture", "patterns"],
    deviation:
      "Persistent columns share ShellContentRegion body insets; the inspector header remains fixed at 56px.",
    render: () => (
      <WorkbenchLayout
        mainLabel="Main content"
        inspectorLabel="Progress"
        main={
          <Input
            aria-label="Draft"
            placeholder="Draft remains mounted across dock changes"
          />
        }
        inspector={<p className="text-body">Result and progress</p>}
      />
    ),
  },
  {
    name: "ShellLayout",
    covers: ["ShellContentRegion"],
    layer: "pattern",
    group: "布局",
    tags: ["vxture", "patterns"],
    deviation:
      "外壳的四件骨架：ShellViewport（整体三分）、ShellHeader（三槽定高）、ShellSidebarFrame（宽度状态机，hidden 是真卸载不是宽度归零）、ShellPageContainer（内容区封顶行宽 + clamp 留白）。单独成件是因为迁移前 console 与 opera 各写各的内容区宽度，两个门户对不上",
    render: () => <ShellLayoutDemo />,
  },
  {
    name: "ShellBootScreen",
    layer: "pattern",
    group: "外壳与登录",
    tags: ["vxture", "patterns"],
    deviation:
      "会话未定时的过渡屏。delayMs 默认 250ms 延迟出现——会话在这之前返回的话用户全程看不到本屏，也就没有「闪一下」。预览面里把延迟调到 0 才看得见",
    render: () => <ShellBootScreenDemo />,
  },
  {
    name: "ShellLauncher",
    layer: "pattern",
    group: "外壳与登录",
    tags: ["vxture", "patterns"],
    deviation:
      "header 最左的九宫格：业务域切换面板。items 是数据，组件不知道有哪些域——多一个域就是数组里多一项，不改组件",
    render: () => <ShellLauncherDemo />,
  },
  {
    name: "ShellScopePanel",
    layer: "pattern",
    group: "外壳与登录",
    tags: ["vxture", "patterns"],
    deviation:
      "同一 ShellScopePanel 支持平铺与 trigger 弹出，共用同一个两级组/项主体；数据、选中值和回调由宿主提供。选择主体使用 Base UI RadioGroup，箭头键切换选项，弹层由同一组件的 trigger 模式提供。",
    render: () => <ShellScopePanelDemo />,
  },
  {
    name: "IdentityInfo",
    layer: "pattern",
    group: "外壳与登录",
    tags: ["vxture", "patterns"],
    deviation:
      "列表、卡片和正文中的身份摘要。独立模式统一48px头像/Logo、默认Title名称16px与Body small辅助说明12px；嵌入行模式继承正文字号/字重/基线，标识按行高满铺且不撑高正文。用户与租户共用两套布局；markMode=image显示上传/默认头像与Logo，markMode=icon固定DS图标，不使用文字缩写；链接覆盖完整身份块。组件只接收展示数据，不获取身份、权限或路由。",
    render: () => <IdentityInfoDemo />,
  },
  {
    name: "ShellPanel",
    covers: [
      "ShellPanelHeader",
      "ShellPanelMeterRow",
      "ShellResourcePanel",
      "ShellResourceMenu",
    ],
    layer: "pattern",
    group: "外壳与登录",
    tags: ["vxture", "patterns"],
    deviation:
      "header 各类浮层面板的公共骨架：Content（定宽/留白/打开时不抢焦点）+ Header + Section + 四种行（信息行 / 控件行 / 计量行 / 可进入行）。四种行共用同一套列与行高，所以图标严格同列——这件事由组件保证，不靠调用方拼 flex 时自觉对齐。左侧租户面板是由 design-system 原语整块组装的验收面；Figma 应按这里的组件契约和示例同步。ShellResourcePanel / ShellResourceMenu 共用头部、资源、可选摘要和操作槽；管理/产品为样例组合，数据、文案、账单内容与路由均由调用方提供",
    render: () => <ShellPanelDemo />,
  },
  {
    name: "ShellToolbox",
    layer: "pattern",
    group: "外壳与登录",
    tags: ["vxture", "patterns"],
    deviation:
      "照 Figma HeaderToolbar（123:43）：圆角胶囊、20px 图标、固定控件间距。常态透明，悬停 / 键盘焦点时整组亮底、指针所在的工具再亮一层。两种用法可混用：items 按定义导入（href 链接 / onClick 回调 / hidden 显隐 / active / disabled / badge），children 自己组合 ShellToolboxButton（转发 ref，可做 PopoverTrigger render）。不绑定弹层。全部隐藏时整只胶囊不渲染。与 Figma 的图形差异：全屏 / 通知 / 设置用字典现有的 corners-out / bell / settings，Figma 画的是 FrameCorners / BellSimple / GearSix",
    render: () => <ShellToolboxDemo />,
  },

  {
    name: "ShellControlled",
    covers: ["ShellSearchField", "ShellSearchResults", "ShellScrollFeedback"],
    layer: "pattern",
    group: "外壳与登录",
    tags: ["vxture", "patterns"],
    deviation:
      "Controlled search and viewport feedback. Host owns query transport, scope and scroll detection.",
    render: () => <ControlledShellDemo />,
  },
  {
    name: "ShellSearchBox",
    layer: "pattern",
    group: "外壳与登录",
    tags: ["vxture", "patterns"],
    deviation:
      "header 中槽的全局搜索。受控 query + 分组结果，过滤与检索全在调用方——DS 不知道搜的是什么。快捷键标示在 effect 里判平台，不在首帧读 navigator（服务端与客户端会渲染出不同键位，触发 hydration 不匹配）",
    render: () => <ShellSearchBoxDemo />,
  },
  {
    name: "ShellSidebarNav",
    layer: "pattern",
    group: "外壳与登录",
    tags: ["vxture", "patterns"],
    deviation:
      "分组可折叠的侧栏导航，收起态只剩图标轨。linkComponent 让组件不依赖任何路由实现（opera 传 next/link，console 传 next-intl 的 locale 感知 Link）；分组展开状态受 closedGroupIds 控制，持久化由 Framework 按产品命名空间适配",
    render: () => <ShellSidebarNavDemo />,
  },
];

/* 需要局部状态的几件单独成组件——registry 本身保持成数据。 */

function CollapsibleDemo() {
  const [open, setOpen] = React.useState(true);
  return (
    <Collapsible
      open={open}
      onOpenChange={setOpen}
      className="flex w-full max-w-content-base-xl flex-col gap-xs"
    >
      <div className="flex items-center justify-between">
        <span className="text-label-lg">已挂载能力（3）</span>
        <CollapsibleTrigger
          render={
            <Button variant="ghost" size="icon-default" aria-label="展开或收起">
              <Icon name={open ? "chevron-up" : "chevron-down"} />
            </Button>
          }
        />
      </div>
      <CollapsibleContent className="flex flex-col gap-xs">
        {["模型接入", "调用审计", "配额管理"].map((item) => (
          <span
            key={item}
            className="rounded-md border border-border px-sm py-xs text-body-small"
          >
            {item}
          </span>
        ))}
      </CollapsibleContent>
    </Collapsible>
  );
}

function CommandDemo() {
  const [open, setOpen] = React.useState(false);
  return (
    <Row label="⌘K 式命令面板；输入过滤、键盘巡航由 cmdk 承担">
      <Button variant="outline" onClick={() => setOpen(true)}>
        打开命令面板
      </Button>
      <CommandDialog open={open} onOpenChange={setOpen}>
        <CommandInput placeholder="输入命令或搜索…" />
        <CommandList>
          <CommandEmpty>没有匹配的命令</CommandEmpty>
          <CommandGroup heading="导航">
            <CommandItem onSelect={() => setOpen(false)}>
              <Icon name="home" />
              回到工作台
              <CommandShortcut>G H</CommandShortcut>
            </CommandItem>
            <CommandItem onSelect={() => setOpen(false)}>
              <Icon name="database" />
              模型接入
            </CommandItem>
            <CommandItem disabled>
              <Icon name="settings" />
              系统设置（禁用）
            </CommandItem>
          </CommandGroup>
          <CommandSeparator />
          <CommandGroup heading="操作">
            <CommandItem onSelect={() => setOpen(false)}>
              <Icon name="plus" />
              新建通道
              <CommandShortcut>⌘ N</CommandShortcut>
            </CommandItem>
          </CommandGroup>
        </CommandList>
      </CommandDialog>
    </Row>
  );
}

/** 件内文案的中文覆盖。应用侧应当收在共享常量里,而不是逐个调用点手写(05 §3.1)。 */
const RATING_LABELS = {
  optionTemplate: "{score} 分，共 {max} 分",
  roleDescription: "评分",
  valueTemplate: "{value} 分，共 {max} 分",
  emptyLabel: "未评分",
};

function RatingDemo() {
  const [product, setProduct] = React.useState<number | null>(4);
  const [price, setPrice] = React.useState<number | null>(null);
  return (
    <Row label="可交互/未评/只读/禁用；再点当前分即清空">
      <span className="flex items-center gap-xs">
        <Rating
          aria-label="产品评分"
          value={product}
          onValueChange={setProduct}
          labels={RATING_LABELS}
          optionLabels={["很差", "较差", "一般", "满意", "很满意"]}
        />
        <span className="text-body-small text-muted-foreground">
          {product === null ? "未评" : `${product} 分`}
        </span>
      </span>
      <Rating
        aria-label="价格评分"
        value={price}
        onValueChange={setPrice}
        labels={RATING_LABELS}
      />
      <Rating
        aria-label="服务评分（只读）"
        value={3}
        readOnly
        labels={RATING_LABELS}
      />
      <Rating aria-label="禁用" value={2} disabled labels={RATING_LABELS} />
    </Row>
  );
}

function ComboboxDemo() {
  const [value, setValue] = React.useState("beta");
  return (
    <Row label="可搜索单选 · 默认按内容收缩，表单场景可 fill">
      <SearchSelect
        value={value}
        onValueChange={setValue}
        placeholder="选择发布通道"
        searchPlaceholder="搜索通道…"
        items={[
          { value: "stable", label: "稳定通道" },
          { value: "beta", label: "灰度通道" },
          { value: "canary", label: "金丝雀通道" },
          { value: "legacy", label: "遗留通道", disabled: true },
        ]}
      />
    </Row>
  );
}

function CalendarDemo() {
  const [date, setDate] = React.useState<Date | undefined>(
    new Date(2026, 7, 12),
  );
  const [range, setRange] = React.useState<
    { from: Date | undefined; to?: Date | undefined } | undefined
  >({
    from: new Date(2026, 7, 5),
    to: new Date(2026, 7, 14),
  });
  return (
    <div className="flex w-full flex-wrap items-start gap-lg">
      <Row label="mode=single" stack>
        <div className="rounded-md border border-border">
          <Calendar
            mode="single"
            defaultMonth={new Date(2026, 7, 1)}
            {...(date !== undefined ? { selected: date } : {})}
            onSelect={setDate}
          />
        </div>
      </Row>
      <Row label="mode=range" stack>
        <div className="rounded-md border border-border">
          <Calendar
            mode="range"
            defaultMonth={new Date(2026, 7, 1)}
            {...(range !== undefined ? { selected: range } : {})}
            onSelect={setRange}
          />
        </div>
      </Row>
    </div>
  );
}

function DatePickerDemo() {
  const [range, setRange] = React.useState<
    import("@vxture/design-system").DateRange | undefined
  >();
  const [end, setEnd] = React.useState<Date | undefined>(new Date(2026, 7, 20));
  const [date, setDate] = React.useState<Date | undefined>(
    new Date(2026, 7, 12),
  );
  return (
    <div className="flex w-full min-w-0 flex-col gap-md">
      <Row label="按内容收缩 · 再点选中日即清空">
        <DatePicker
          {...(date !== undefined ? { value: date } : {})}
          onValueChange={setDate}
          placeholder="选择生效日期"
        />
      </Row>
      <Row label="日期范围 · 双月选择起止日期（宽屏并排，窄屏纵排）">
        <DatePicker
          mode="range"
          cancelLabel="放弃"
          confirmLabel="确认"
          {...(range ? { value: range } : {})}
          onValueChange={setRange}
          placeholder="选择日期范围"
        />
      </Row>
      <Row label="起止组合 · 各自选择，控件始终按内容收缩">
        <DatePicker
          {...(date ? { value: date } : {})}
          onValueChange={setDate}
          placeholder="开始日期"
        />
        <span
          className="text-body-default text-muted-foreground"
          aria-hidden="true"
        >
          –
        </span>
        <DatePicker
          {...(end ? { value: end } : {})}
          onValueChange={setEnd}
          placeholder="结束日期"
        />
      </Row>
    </div>
  );
}

/**
 * 预览用的语言目录。DS 不拥有语言目录（`LocaleSelectOption` 的注释：支持哪些
 * 语言是平台业务事实），`ShellPreferencePanel` / `ShellLocaleSwitcher` 的缺省
 * 选项是空数组——不传就是一个空下拉，所以预览必须自己给。
 */
const PREVIEW_LOCALES = [
  { locale: "zh-CN", nativeName: "简体中文", flag: "CN" },
  { locale: "en-US", nativeName: "English", flag: "EN" },
];

/** 验证码控件及面板预览。 */
function InputOTPDemo() {
  return (
    <div className="flex flex-col gap-lg">
      <Row label="6 位 · 统一3–3分组，默认配方" stack>
        <InputOTP maxLength={6} aria-label="六位验证码" />
      </Row>
      <Row label="8 位 · 同一配方4–4分组，只传长度" stack>
        <InputOTP maxLength={8} aria-label="八位验证码" />
      </Row>
      <Row label="6 位 / 8 位验证码面板" stack>
        <div className="@container flex w-full min-w-0 flex-wrap items-start gap-lg">
          {OTP_DIALOGS.map((d) => (
            <Card
              key={d.title}
              className="w-fit min-w-0 max-w-full"
              data-slot="otp-example-card"
              data-otp-length={d.length}
              style={
                {
                  // Both panels use the eight-slot row's size when the viewport is narrow.
                  "--vx-otp-slot-width":
                    "min(var(--spacing-control-2xl), calc((100cqi - 2 * var(--space-xl) - 2px - var(--spacing-icon-md)) / 8 - var(--space-xs)))",
                } as React.CSSProperties
              }
            >
              <CardHeader>
                <SectionHeader
                  title={d.title}
                  family="title"
                  size="lg"
                  level={3}
                  divider={false}
                />
                <CardDescription>{d.description}</CardDescription>
              </CardHeader>
              <CardContent className="flex min-w-0 flex-col gap-lg">
                <div className="grid w-fit max-w-full gap-lg">
                  <InputOTP maxLength={d.length} aria-label={d.title} />
                  <Button size="xl" className="w-full">
                    验证
                  </Button>
                </div>
              </CardContent>
              <CardFooter className="justify-center">
                <CardDescription>{d.footer}</CardDescription>
              </CardFooter>
            </Card>
          ))}
        </div>
      </Row>
    </div>
  );
}

const OTP_DIALOGS = [
  {
    title: "手机邮箱验证码",
    length: 6,
    description: "请输入发送到您手机或邮箱的 6 位验证码",
    footer: (
      <>
        <span>没有收到验证码？</span>
        <a href="#resend" className="text-primary-text">
          重新发送
        </a>
      </>
    ),
  },
  {
    title: "八位验证码",
    length: 8,
    description: "请输入发送给您的 8 位验证码",
    footer: <a href="#recover">无法完成验证？尝试恢复</a>,
  },
];

/** Figma HeaderToolbar（123:43）的六个工具，作为可开关的定义。 */
const TOOLBOX_TOOLS = [
  { key: "theme", icon: "sun", label: "主题" },
  { key: "locale", icon: "globe", label: "语言" },
  { key: "fullscreen", icon: "corners-out", label: "全屏" },
  { key: "help", icon: "help", label: "帮助" },
  { key: "notifications", icon: "bell", label: "消息" },
  { key: "settings", icon: "settings", label: "配置" },
] as const;

function ShellToolboxDemo() {
  const [shown, setShown] = React.useState<Record<string, boolean>>(() =>
    Object.fromEntries(TOOLBOX_TOOLS.map((t) => [t.key, true])),
  );
  const [fullscreen, setFullscreen] = React.useState(false);
  const [theme, setTheme] = React.useState<"light" | "dark">("light");

  const on = (key: string) => shown[key] ?? false;

  /* 标准顺序：主题 语言 全屏 帮助 消息 配置（owner 2026-09-26）。这里用底层的
     组合式逐件摆出来，演示 ShellToolboxButton / ShellToolboxLink；产品里直接用
     ShellHeaderTools，顺序与交互由它固定。 */
  return (
    <div className="flex flex-col gap-lg">
      <Row
        label="照 Figma HeaderToolbar（123:43）：组合式，按标准顺序；语言接弹层"
        stack
      >
        <ShellToolbox label="工具">
          {on("theme") ? (
            <ShellToolboxButton
              icon={theme === "light" ? "sun" : "moon"}
              label={theme === "light" ? "切到暗色" : "切到亮色"}
              onClick={() =>
                setTheme((t) => (t === "light" ? "dark" : "light"))
              }
            />
          ) : null}
          {on("locale") ? (
            <Popover>
              <PopoverTrigger
                render={<ShellToolboxButton icon="globe" label="语言" />}
              />
              <PopoverContent align="end" className="w-auto">
                <LocaleSelectPanel
                  activeLocale="zh-CN"
                  options={PREVIEW_LOCALES}
                  onSelect={() => {}}
                />
              </PopoverContent>
            </Popover>
          ) : null}
          {on("fullscreen") ? (
            <ShellToolboxButton
              icon="corners-out"
              label="全屏"
              active={fullscreen}
              onClick={() => setFullscreen((v) => !v)}
            />
          ) : null}
          {on("help") ? (
            <ShellToolboxLink icon="help" label="帮助" href="#help" newTab />
          ) : null}
          {on("notifications") ? (
            <ShellToolboxButton icon="bell" label="消息" badge />
          ) : null}
          {on("settings") ? (
            <ShellToolboxLink icon="settings" label="配置" href="#settings" />
          ) : null}
        </ShellToolbox>
      </Row>
      <Row
        label="显示 / 隐藏：关掉的工具不渲染、不占位；全关时整只胶囊不出"
        stack
      >
        <div className="flex flex-wrap gap-md">
          {TOOLBOX_TOOLS.map((t) => (
            <div
              key={t.key}
              className="flex items-center gap-xs text-body-small text-foreground"
            >
              <Switch
                aria-label={t.label}
                checked={shown[t.key] ?? false}
                onCheckedChange={(v) => setShown((s) => ({ ...s, [t.key]: v }))}
              />
              {t.label}
            </div>
          ))}
        </div>
      </Row>
    </div>
  );
}

/**
 * 顶栏标准工具箱的示例数据（owner 2026-09-26：主题 语言 全屏 帮助 消息 配置，
 * 顺序与交互由 ShellHeaderTools 固定）。访客（官网未登录 / 产品页）只给前三件；
 * 登录后给全部六件。
 */

/** 三种工作台共用的右侧：搜索、智能体、工具箱、头像。 */

/** 当前租户：无图标的范围按钮，点开切换租户（Figma Header_Tenant_Select）。 */

/**
 * 四种页面视角的顶栏（owner 2026-09-25，09-26 重排）。每一种都只用 DS 零件拼，
 * preview 不手写任何视觉——各门户照着拼出来的就是同一个样子。
 *
 * 高度：工作台三种用缺省 `md`（48px），官网 `xl`（64px）。
 */

/** Field 只读展示的示例数据（6 条，够排两行三列）。 */
const FIELD_VALUE_SAMPLE: ReadonlyArray<readonly [string, string]> = [
  ["名称", "平台运维"],
  ["标识", "ws-ops-001"],
  ["所属租户", "Tenant Name"],
  ["状态", "运行中"],
  ["创建人", "User Name"],
  ["创建时间", "2026-09-01 10:24"],
];

/**
 * 照 Figma 的 UserPanel（190:603）配的整块内容，ShellChrome 与 ShellPanel 两页
 * 共用同一份——各写一份，两页的用户面板迟早对不上。
 */
const PREVIEW_SCOPE_GROUPS: React.ComponentProps<
  typeof ShellScopePanel
>["groups"] = [
  {
    key: "ruyin",
    logoSrc: tenantDefaultLogoSrc,
    title: "如影智能科技有限公司",
    titleAside: <Badge>组织</Badge>,
    icon: "buildings",
    options: [
      {
        key: "ruyin-default",
        label: "默认工作区",
        description: "默认工作空间",
        icon: "workspace",
      },
    ],
  },
  {
    key: "personal",
    title: "个人租户",
    titleAside: <Badge>个人</Badge>,
    icon: "building-office",
    options: [
      {
        key: "personal-default",
        label: "个人工作区",
        description: "默认工作空间",
        icon: "workspace",
      },
    ],
  },
];

function useFigmaUserPanel() {
  const [scopeKey, setScopeKey] = React.useState("ruyin-default");
  const scopeSwitcher = (trigger: React.ReactElement) => (
    <ShellScopePanel
      ariaLabel="切换租户与工作空间"
      value={scopeKey}
      onSelect={setScopeKey}
      trigger={trigger}
      groups={PREVIEW_SCOPE_GROUPS}
    />
  );
  const switchScopeEntry = scopeSwitcher(
    <ShellPanelRow
      icon="arrow-left-right"
      label="切换租户"
      description="选择租户及其工作空间"
      chevron
    />,
  );

  const [locale, setLocale] = React.useState<"zh-CN" | "en-US">("zh-CN");
  const visual = useTheme();
  const {
    mode: theme,
    setMode: setTheme,
    density,
    setDensity,
    fontSize,
    setFontSize,
  } = visual;
  /*
   * `ShellUserMenu`（头像 + 弹层）与
   * `ShellUserPanel`（平铺）吃**同一份**——前者弹层里装的就是后者，两处渲染的
   * 是同一份代码。
   */
  const { value: contentWidth, setValue: setContentWidth } = useContentWidth();
  const userPanel = {
    user: {
      displayName: "User Name",
      phone: { callingCode: "+86", number: "18022228888" },
      statusTag: { label: "个人认证", verified: true },
    },
    extras: (
      <ShellPanelSlots
        label="账户标识"
        emptySlotLabel="空徽章位"
        slots={[{ key: "growth", src: badgeArtwork4.src, label: "成长等级 4" }]}
      />
    ),
    settings: (
      <ShellPreferencePanel
        localeOptions={PREVIEW_LOCALES}
        locale={locale}
        theme={theme}
        density={density}
        fontSize={fontSize}
        contentWidth={contentWidth}
        onContentWidthChange={setContentWidth}
        labels={{
          title: "偏好设置",
          locale: "语言",
          theme: "外观",
          density: "界面密度",
          fontSize: "字体大小",
          contentWidth: "内容宽度",
          contentWidthOptions: {
            narrow: "窄屏",
            default: "默认",
            wide: "宽屏",
          },
          themeOptions: { system: "系统", light: "亮色", dark: "暗色" },
          densityOptions: {
            compact: "紧凑",
            default: "标准",
            comfortable: "宽松",
          },
          fontSizeOptions: { small: "较小", default: "默认", large: "较大" },
        }}
        onLocaleChange={(next) => setLocale(next as "zh-CN" | "en-US")}
        onThemeChange={(next) => setTheme(next)}
        onDensityChange={setDensity}
        onFontSizeChange={setFontSize}
      />
    ),
    links: [
      { key: "profile", label: "个人中心", icon: "user", href: "#profile" },
    ],
    actions: [
      {
        key: "switch",
        label: "切换账号",
        icon: "user-switch",
        onClick: () => {},
      },
      // danger 语气（2026-08-18 批 D 补齐）：红字 + hover 淡红底，四端登出同款。
      {
        key: "logout",
        label: "退出登录",
        icon: "sign-out",
        danger: true,
        onClick: () => {},
      },
    ],
  } satisfies React.ComponentProps<typeof ShellUserPanel>;
  return {
    userPanel,
    locale,
    setLocale,
    theme,
    setTheme,
    switchScopeEntry,
    scopeLabel: scopeKey === "ruyin-default" ? "如影" : "个人租户",
  };
}

function ShellHeaderPartsDemo() {
  const product = {
    label: "Vxtpl",
    href: "/",
    logoSrc: exampleProductMark.src,
  };
  return (
    <div className="flex w-full flex-col gap-md">
      <Row label="公共门禁" stack>
        <div className="w-full" data-header-example="gate">
          <ShellHeader
            layout="centered"
            height="xl"
            surface="transparent"
            leading={<ShellBrandIdentity product={product} recipe="public" />}
          />
        </div>
      </Row>
      <Row label="产品工作台" stack>
        <div className="w-full" data-header-example="product">
          <ShellHeader
            surface="background"
            leading={
              <ShellProductBrand {...product} label="示例产品" tier="PRO" />
            }
          />
        </div>
      </Row>
      <Row label="平台管理 · 当前域" stack>
        <div className="w-full" data-header-example="management">
          <ShellHeader
            surface="background"
            leading={
              <>
                <div className="flex min-w-0 items-center gap-xs">
                  <ShellPlatformBrand />
                  <ShellAdminBadge />
                </div>
                <ShellHeaderDivider />
                <ShellHeaderDomain>example.test</ShellHeaderDomain>
              </>
            }
          />
        </div>
      </Row>
    </div>
  );
}

function ShellChromeDemo() {
  const { userPanel, locale, setLocale, theme, setTheme } = useFigmaUserPanel();

  const { density, setDensity, fontSize, setFontSize } = useTheme();
  const { value: contentWidth, setValue: setContentWidth } = useContentWidth();
  return (
    <div className="flex w-full flex-col gap-md">
      <Row label="ShellBrandIdentity (32px / artwork 24px)">
        <ShellBrandIdentity
          product={{
            label: "Product",
            href: "/",
            logoSrc: exampleProductMark.src,
          }}
        />
      </Row>
      <Row label="ShellBrand">
        <ShellBrand label="Vxture" />
      </Row>
      <Row label="ShellIconButton（默认 / 激活 / 禁用）">
        <ShellIconButton icon="bell" label="通知" />
        <ShellIconButton icon="search" label="搜索" active />
        <ShellIconButton icon="settings" label="设置" disabled />
      </Row>
      <Row label="ShellThemeToggle / ShellLocaleSwitcher">
        <ShellToolbox label="主题与语言工具">
          <ShellThemeToggle
            currentTheme={theme === "dark" ? "dark" : "light"}
            onThemeChange={(next) => setTheme(next)}
          />
          <ShellLocaleSwitcher
            options={PREVIEW_LOCALES}
            currentLocale={locale}
            onLocaleChange={(next) => setLocale(next as "zh-CN" | "en-US")}
          />
        </ShellToolbox>
      </Row>
      {/*
       * 两件组合使用：`ShellUserMenu` 是 header 上的头像按钮 + 弹层，弹层里装的
       * 就是 `ShellUserPanel`。平铺的面板只在 ShellPanel 页摆一次（与 TenantPanel
       * 并排），这里不再重复，避免看起来像两个不同的件。
       */}
      <Row label="ShellUserMenu · 头像按钮，点开是 ShellUserPanel（平铺见 ShellPanel 页）">
        <ShellUserMenu {...userPanel} />
      </Row>
      <Row label="ShellPreferencePanel" stack>
        <ShellPreferencePanel
          localeOptions={PREVIEW_LOCALES}
          locale={locale}
          theme={theme}
          density={density}
          fontSize={fontSize}
          onLocaleChange={(next) => setLocale(next as "zh-CN" | "en-US")}
          onThemeChange={(next) => setTheme(next)}
          onDensityChange={setDensity}
          onFontSizeChange={setFontSize}
          contentWidth={contentWidth}
          onContentWidthChange={setContentWidth}
          showContentWidth
        />
      </Row>
      <Row label="法律页脚" stack>
        <ShellFooter
          legalLabel="法律信息"
          copyright="© 2026 Vxture"
          links={[
            { href: "#terms", label: "服务条款" },
            { href: "#privacy", label: "隐私政策" },
          ]}
        />
      </Row>
    </div>
  );
}

function BannerDemo() {
  const [dismissed, setDismissed] = React.useState(false);
  return (
    <div className="flex w-full flex-col gap-sm">
      {TONES.map((tone) => (
        <Banner
          key={tone}
          tone={tone}
          title={`${tone} 语气的常驻提示`}
          description="图标由语气决定，调用方不传——同一语气在各处配不同的图就散了。"
        />
      ))}
      <Banner
        tone="warning"
        title="带动作与关闭"
        description="onDismiss 给了才出现关闭按钮：不是所有状态都允许用户自行消掉。"
        action={<Button variant="outline">去处理</Button>}
        {...(dismissed ? {} : { onDismiss: () => setDismissed(true) })}
      />
      {dismissed ? (
        <Button
          variant="ghost"
          size="default"
          onClick={() => setDismissed(false)}
        >
          恢复关闭按钮
        </Button>
      ) : null}
    </div>
  );
}

interface DemoRow {
  readonly id: string;
  readonly name: string;
  readonly owner: string;
  readonly calls: number;
  /** 金额：位数与 calls 差得远，好看出「最长的居中、短的向它右对齐」。 */
  readonly amount: number;
  readonly tone: (typeof TONES)[number];
  readonly status: string;
}

const DEMO_ROWS: readonly DemoRow[] = [
  {
    id: "r1",
    name: "主力推理通道",
    owner: "平台运维",
    calls: 128493,
    amount: 1284930.5,
    tone: "success",
    status: "运行中",
  },
  {
    id: "r2",
    name: "批处理通道",
    owner: "数据组",
    calls: 20418,
    amount: 2041.8,
    tone: "warning",
    status: "配额将满",
  },
  {
    id: "r3",
    name: "灰度通道",
    owner: "模型组",
    calls: 912,
    amount: 9.12,
    tone: "neutral",
    status: "已暂停",
  },
];

function DataTableDemo() {
  const [actionMode, setActionMode] = React.useState<"icon" | "buttons">(
    "icon",
  );
  const [sort, setSort] = React.useState({
    columnId: "calls",
    direction: "desc" as "asc" | "desc",
  });
  const [selected, setSelected] = React.useState<readonly string[]>([]);
  const [state, setState] = React.useState<"data" | "loading" | "empty">(
    "data",
  );

  // 按**当前排序列**排，不是写死 calls：标了 sortable 的列点下去必须真的排，
  // 否则就是一个点了变样子、数据不动的控件。
  const rows =
    state === "data"
      ? [...DEMO_ROWS].sort((a, b) => {
          const key = sort.columnId === "amount" ? "amount" : "calls";
          return sort.direction === "asc" ? a[key] - b[key] : b[key] - a[key];
        })
      : [];

  return (
    <div className="flex w-full flex-col gap-sm">
      <SegmentedControl
        size="default"
        ariaLabel="表格状态"
        value={state}
        onChange={setState}
        items={[
          { value: "data", label: "有数据" },
          { value: "loading", label: "加载中" },
          { value: "empty", label: "空态" },
        ]}
      />
      <BulkActionBar
        count={selected.length}
        onClear={() => setSelected([])}
        actions={[
          { id: "export", label: "导出", icon: "arrow-down" },
          {
            id: "delete",
            label: "删除",
            icon: "trash",
            danger: true,
            confirm: {
              verb: "删除",
              target: `选中的 ${selected.length} 条通道`,
              consequence: "删除后不可恢复，通道上的调用记录一并清除。",
              onConfirm: () => setSelected([]),
            },
          },
        ]}
      />
      <SegmentedControl
        size="default"
        ariaLabel="表格操作模式"
        value={actionMode}
        onChange={setActionMode}
        items={[
          { value: "icon", label: "单图标 · 64px" },
          { value: "buttons", label: "外放按钮 · 128px" },
        ]}
      />
      <DataTable<DemoRow>
        rows={rows}
        rowKey={(row) => row.id}
        loading={state === "loading"}
        /* 件自带的四处文案是**英文托底**（DS 零语言假设），不传就会在这张中文表里
           冒出一个英文的「Actions」表头——中英混排不是件的缺陷，是调用方漏传。
           本演示因此把它们一并传上，既让预览页自洽，也把 i18n 接缝演示出来。 */
        labels={{
          rowActions: "操作",
          expand: "展开",
          selectAll: "全选本页",
          deselectAll: "取消本页全选",
          selectRow: "选择本行",
        }}
        empty={
          <EmptyState
            title="还没有任何通道"
            description="创建第一条通道后，这里会显示它的调用量与状态。"
            action={<Button>新建通道</Button>}
          />
        }
        sort={sort}
        onSortChange={setSort}
        selectedKeys={selected}
        onSelectionChange={setSelected}
        indexStart={1}
        rowActionsMode={actionMode}
        rowActions={(row) => (
          <span className="inline-flex items-center justify-end gap-2xs">
            {actionMode === "buttons" ? (
              <Button variant="ghost">编辑</Button>
            ) : null}
            <ActionMenu
              items={[
                { id: "edit", label: "编辑", icon: "edit" },
                {
                  id: "delete",
                  label: "删除",
                  icon: "trash",
                  danger: true,
                  separatorBefore: true,
                  confirm: {
                    verb: "删除",
                    target: `通道 ${row.name}`,
                    consequence: "删除后不可恢复，该通道的调用记录一并清除。",
                    // 前置条件是判据不是提示语：运行中的通道点删除，确认钮就是灰的。
                    preconditions: [
                      { label: "通道已停用", met: row.status === "已暂停" },
                    ],
                    onConfirm: () => undefined,
                  },
                },
              ]}
            />
          </span>
        )}
        footer={
          <Pagination
            className="w-full"
            page={1}
            pageCount={3}
            total={rows.length * 3}
            filteredTotal={rows.length}
            pageSize={10}
            onPageSizeChange={() => undefined}
            onPageChange={() => undefined}
          />
        }
        columns={[
          {
            id: "name",
            header: "名称",
            cell: (row) => (
              <TableTitleCell
                icon="stack"
                title={row.name}
                description={`ch-${row.id} · ${row.owner}`}
                onTitleClick={() => undefined}
              />
            ),
          },
          {
            id: "calls",
            header: "调用量",
            // Formatted counts share a measured block; preserve thousands separators.
            align: "numeric",
            sortable: true,
            cell: (row) => row.calls.toLocaleString("zh-CN"),
          },
          {
            // 金额：走 `money` 档。示例里故意给了位数差很多的值，好看出
            // 「块居中、短值向最长的那个右对齐」。货币符号一律带上。
            // 也标 sortable：金额是最典型的可排序列，之前漏了标，于是这一列没有
            // 方向标——排序控件是**逐列开关**（column.sortable + onSortChange），
            // 不是 DS 的默认行为。
            id: "amount",
            header: "本期金额",
            align: "money",
            sortable: true,
            cell: (row) =>
              row.amount.toLocaleString("zh-CN", {
                style: "currency",
                currency: "CNY",
              }),
          },
          {
            id: "status",
            header: "状态",
            cell: (row) => (
              <StatusBadge tone={row.tone}>{row.status}</StatusBadge>
            ),
          },
        ]}
      />
    </div>
  );
}

const HEADING_EXAMPLES = [
  {
    level: 1,
    icon: "squares-four",
    title: "一级标题",
    description: "页面概览与主要操作。",
  },
  {
    level: 2,
    icon: "database",
    title: "二级标题",
    description: "板块说明与区域操作。",
  },
  {
    level: 3,
    icon: "stack",
    title: "三级标题",
    description: "模块说明位于标题下方。",
  },
  {
    level: 4,
    icon: "stack",
    title: "四级标题",
    description: "同一布局可用于紧凑分组。",
  },
] as const;

function HeadingComparison() {
  return (
    <div className="grid w-full min-w-0 grid-cols-1 gap-x-lg gap-y-md rounded-lg border border-dashed border-border p-md xl:grid-cols-2">
      <p className="hidden text-label-lg text-muted-foreground xl:block">
        单行
      </p>
      <p className="hidden text-label-lg text-muted-foreground xl:block">
        带描述
      </p>
      {HEADING_EXAMPLES.flatMap(({ level, title, description, icon }) =>
        [false, true].map((withDescription) => {
          const props = {
            title,
            icon,
            action: <PreviewHeaderActions label="操作" />,
            ...(withDescription ? { description } : {}),
          };
          const key = title + String(withDescription);
          return level === 1 ? (
            <ViewHeader key={key} {...props} />
          ) : (
            <SectionHeader key={key} level={level} {...props} />
          );
        }),
      )}
      <SectionHeader
        level={3}
        title="无图标"
        action={<PreviewHeaderActions label="操作" />}
      />
      <SectionHeader
        level={3}
        title="无图标"
        description="标题与描述沿同一左边缘。"
        action={<PreviewHeaderActions label="操作" />}
      />
    </div>
  );
}

function PreviewHeaderActions({ label }: { label: string }) {
  return (
    <>
      <Button variant="outline">{label}</Button>
      <ActionMenu
        label={`${label}：更多操作`}
        items={[
          { id: "edit", label: "编辑", icon: "edit" },
          { id: "copy", label: "复制", icon: "copy" },
        ]}
      />
    </>
  );
}

function DropdownMenuDemo() {
  return (
    <div className="flex w-full flex-col gap-md">
      {[false, true].map((named) => (
        <Row
          key={String(named)}
          label={
            named ? "可选：多类别显示组名" : "默认：无组名，保留组间分隔线"
          }
        >
          <DropdownMenu>
            <DropdownMenuTrigger
              render={
                <Button variant="outline">
                  {named ? "有组名菜单" : "下拉菜单"}
                </Button>
              }
            />
            <DropdownMenuContent>
              <DropdownMenuGroup>
                {named ? <DropdownMenuLabel>编辑操作</DropdownMenuLabel> : null}
                <DropdownMenuItem icon="edit">编辑</DropdownMenuItem>
                <DropdownMenuItem icon="copy">复制</DropdownMenuItem>
              </DropdownMenuGroup>
              <DropdownMenuSeparator />
              <DropdownMenuGroup>
                {named ? <DropdownMenuLabel>其他操作</DropdownMenuLabel> : null}
                <DropdownMenuItem icon="archive" disabled>
                  禁用项
                </DropdownMenuItem>
              </DropdownMenuGroup>
            </DropdownMenuContent>
          </DropdownMenu>
        </Row>
      ))}
    </div>
  );
}

function ContextMenuDemo() {
  return (
    <div className="flex w-full flex-col gap-md">
      {[false, true].map((named) => (
        <Row
          key={String(named)}
          label={
            named
              ? "可选：多类别显示组名"
              : "默认：无组名，保留状态、快捷键与子菜单指示"
          }
          stack
        >
          <ContextMenu>
            <ContextMenuTrigger className="flex h-media-lg w-full max-w-content-base-xl items-center justify-center rounded-md border border-dashed border-border text-body-small text-muted-foreground">
              {named ? "右键查看有组名菜单" : "在这块区域里右键"}
            </ContextMenuTrigger>
            <ContextMenuContent>
              <ContextMenuGroup>
                {named ? <ContextMenuLabel>文件操作</ContextMenuLabel> : null}
                <ContextMenuItem icon="edit">重命名</ContextMenuItem>
                <ContextMenuItem icon="folder" disabled>
                  移动（禁用）
                </ContextMenuItem>
              </ContextMenuGroup>
              <ContextMenuSeparator />
              <ContextMenuGroup>
                {named ? <ContextMenuLabel>视图设置</ContextMenuLabel> : null}
                <ContextMenuCheckboxItem checked>
                  显示已归档
                </ContextMenuCheckboxItem>
                <ContextMenuSub>
                  <ContextMenuSubTrigger icon="sort-ascending">
                    排序方式
                  </ContextMenuSubTrigger>
                  <ContextMenuSubContent>
                    <ContextMenuRadioGroup value="name">
                      <ContextMenuRadioItem value="name">
                        按名称
                      </ContextMenuRadioItem>
                      <ContextMenuRadioItem value="time">
                        按时间
                      </ContextMenuRadioItem>
                    </ContextMenuRadioGroup>
                  </ContextMenuSubContent>
                </ContextMenuSub>
              </ContextMenuGroup>
              <ContextMenuSeparator />
              <ContextMenuGroup>
                {named ? <ContextMenuLabel>危险操作</ContextMenuLabel> : null}
                <ContextMenuItem icon="trash" danger>
                  删除
                </ContextMenuItem>
              </ContextMenuGroup>
            </ContextMenuContent>
          </ContextMenu>
        </Row>
      ))}
    </div>
  );
}

function SegmentedControlDemo() {
  const [size, setSize] = React.useState(20);
  const [mode, setMode] = React.useState<"list" | "cards">("list");
  const [view, setView] = React.useState<"list" | "cards" | "table">("cards");
  return (
    <>
      <Row label="默认规格 · 每页条数（原 PageSizePicker）">
        <SegmentedControl
          size="default"
          ariaLabel="每页条数"
          value={size}
          onChange={setSize}
          items={[10, 20, 50, 100].map((n) => ({
            value: n,
            label: String(n),
            ariaLabel: `每页 ${n} 条`,
          }))}
        />
      </Row>
      <Row label="纯图标 · rounded · 圆角分段（32px，必须给 ariaLabel）">
        <SegmentedControl
          ariaLabel="展示方式"
          value={mode}
          onChange={setMode}
          items={[
            { value: "list", icon: "list-bullets", ariaLabel: "列表" },
            { value: "cards", icon: "squares-four", ariaLabel: "卡片" },
          ]}
        />
      </Row>
      <Row label="纯图标 · joined · 直角接缝（32px，柔和选中态）">
        <SegmentedControl
          appearance="joined"
          ariaLabel="衔接图标视图"
          value={mode}
          onChange={setMode}
          items={[
            { value: "list", icon: "list-bullets", ariaLabel: "列表" },
            { value: "cards", icon: "squares-four", ariaLabel: "卡片" },
          ]}
        />
      </Row>
      <Row label="图标 + 文字，含禁用项">
        <SegmentedControl
          value={view}
          onChange={setView}
          items={[
            { value: "list", icon: "list-bullets", label: "列表" },
            { value: "cards", icon: "squares-four", label: "卡片" },
            { value: "table", icon: "table", label: "表格", disabled: true },
          ]}
        />
      </Row>
      <Row label="appearance=joined · 直角接缝，柔和选中态">
        <SegmentedControl
          appearance="joined"
          ariaLabel="衔接文字视图"
          value={view}
          onChange={setView}
          items={[
            { value: "list", icon: "list-bullets", label: "列表" },
            { value: "cards", icon: "squares-four", label: "卡片" },
            { value: "table", icon: "table", label: "表格", disabled: true },
          ]}
        />
      </Row>
    </>
  );
}

function SectionNavDemo() {
  const [active, setActive] = React.useState("profile");
  const items = [
    { key: "profile", label: "基本信息", description: "名称、头像与联系方式" },
    {
      key: "security",
      label: "安全",
      description: "登录方式与二次验证",
      meta: <StatusBadge tone="warning">待完善</StatusBadge>,
    },
    {
      key: "billing",
      label: "账单",
      description: "账单记录和支付信息",
      meta: <Badge>3</Badge>,
    },
    { key: "audit", label: "审计日志", disabled: true },
  ];
  const current = items.find((item) => item.key === active);

  return (
    <div id="c-SectionNav" className="w-full">
      <SplitViewLayout
        className="w-full rounded-lg border border-dashed border-border p-lg"
        navigation={
          <SectionNav activeKey={active} onSelect={setActive} items={items} />
        }
        content={
          <Section title={current?.label}>
            <p className="text-body-small text-muted-foreground">
              {current?.description}
            </p>
          </Section>
        }
      />
    </div>
  );
}

/**
 * 确认之后还有一道 step-up 的形态（admin 删角色：runWithStepUp(() => deleteRole())）。
 *
 * DS 不知道 step-up 是什么——TOTP 是 admin 的认证策略，建模它就是把业务焊进来。
 * 接缝是现成的：`confirm.onConfirm` 返回 Promise，谁来 resolve 它是调用方的事。
 * 这里摆出来是为了验**形状**问题：两层 radix 模态叠加时，确认框停在「处理中」、
 * step-up 压在上面，焦点陷阱会不会打架。这一条是 DS 的活。
 */
function ConfirmStepUpDemo() {
  const [stepUp, setStepUp] = React.useState<(() => void) | null>(null);

  return (
    <div className="flex w-full flex-col gap-sm">
      <Row label="确认 → 处理中 → step-up 压在上面。两层模态各自的焦点陷阱不该打架">
        <DestructiveButton
          confirm={{
            verb: "删除",
            target: "角色 平台运营",
            consequence:
              "删除后不可恢复，绑定该角色的操作员会立即失去对应权限。",
            onConfirm: () =>
              /* 调用方把 resolve 攥在手里，step-up 过了才兑现——确认框在此期间
                 停在「处理中」，失败则不关。DS 只认这个 Promise。 */
              new Promise<void>((resolve) => {
                setStepUp(() => resolve);
              }),
          }}
        >
          删除角色
        </DestructiveButton>
      </Row>
      <DialogForm
        open={stepUp !== null}
        onOpenChange={(next) => {
          if (!next) setStepUp(null);
        }}
        title="二次验证"
        description="删除角色需要再验证一次身份。"
        danger
        submitLabel="验证并删除"
        onSubmit={(event) => {
          event.preventDefault();
          stepUp?.();
          setStepUp(null);
        }}
      >
        <div className="flex flex-col gap-2xs">
          <Label htmlFor="preview-stepup-totp">动态验证码</Label>
          <Input id="preview-stepup-totp" placeholder="6 位数字" />
        </div>
      </DialogForm>
    </div>
  );
}

function ConfirmDestructiveDemo() {
  const [revoking, setRevoking] = React.useState(false);
  return (
    <div className="flex w-full flex-col gap-sm">
      <Row label="三态：对勾=满足、红叉=确认没满足、灰问号=查不到（门闩仍由调用方的 met 决定）">
        <DestructiveButton
          confirm={{
            verb: "删除",
            target: "模型服务 gpt-4o-mini",
            consequence:
              "删除后不可恢复，已签发给该服务的密钥同时失效，正在进行的请求会立刻中断。",
            preconditions: [
              { label: "服务已下线", met: true },
              {
                /* 查不到：门闩由调用方判（这里判「挡住」），件只负责别把它画成红叉
                   ——红叉是「确认了没满足」，而这一条我们根本没查到。 */
                label: "没有入口或授权还在引用它",
                met: false,
                unknown: true,
                note: "汇总接口读不到，按未满足处理",
              },
            ],
            onConfirm: () => undefined,
          }}
        >
          删除模型服务
        </DestructiveButton>
      </Row>
      <Row label="独立受控用法：触发器不是 Button 时（表格行、快捷键、程序化）仍可直接用本件">
        <Button
          variant="destructive"
          confirmExempt="本行演示独立受控用法，确认由下方的 ConfirmDestructive 承担"
          onClick={() => setRevoking(true)}
        >
          吊销密钥
        </Button>
        <ConfirmDestructive
          open={revoking}
          onOpenChange={setRevoking}
          verb="吊销"
          target="密钥 sk-live-…f21a"
          consequence="吊销后立即失效，用它接入的服务会开始返回 401，且无法再启用同一把密钥。"
          preconditions={[{ label: "近 7 天无调用记录", met: true }]}
          onConfirm={() => setRevoking(false)}
        />
      </Row>
      <Row label="titleTemplate 交还语序：英文托底，中文传 {verb}{target}？">
        <DestructiveButton
          confirm={{
            verb: "Delete",
            target: "model service gpt-4o-mini",
            consequence:
              "This cannot be undone. Keys issued to this service stop working immediately.",
            preconditions: [{ label: "Service is offline", met: true }],
            onConfirm: () => undefined,
          }}
        >
          Delete model service
        </DestructiveButton>
      </Row>
      <Row label="显式豁免：拦截在别处时写明理由，理由可 grep">
        <Button
          variant="destructive"
          confirmExempt="归档可在回收站原样还原，不构成不可逆操作"
          onClick={() => undefined}
        >
          归档工作空间
        </Button>
      </Row>
    </div>
  );
}

/**
 * 变体画廊按 `BUTTON_VARIANTS` 遍历全部挡位，`variant` 因此是**运行时值**——
 * Button 的判别联合选不出分支（`destructive` 那一支要求 confirm 或 confirmExempt）。
 *
 * 画廊摆的是样式不是动作，统一按豁免处理。这里必须回收一次类型：类型系统无法
 * 从一个运行时字符串推出「这一档要不要带确认」，而画廊的价值恰恰在于遍历全部
 * 挡位、不漏一档。
 */
function galleryVariant(v: ButtonVariant): ButtonProps {
  return v === "destructive"
    ? { variant: v, confirmExempt: "变体画廊，摆的是样式不是动作" }
    : { variant: v };
}

function BulkActionBarDemo() {
  const [count, setCount] = React.useState(3);
  return (
    <div className="flex w-full flex-col gap-sm">
      <Row label="count 归零后整条消失">
        <Button variant="outline" size="default" onClick={() => setCount(3)}>
          选中 3 项
        </Button>
        <Button variant="outline" size="default" onClick={() => setCount(0)}>
          清空选中
        </Button>
      </Row>
      <BulkActionBar
        count={count}
        onClear={() => setCount(0)}
        actions={[
          { id: "export", label: "导出", icon: "arrow-down" },
          { id: "disable", label: "停用", icon: "stop" },
          {
            id: "delete",
            label: "删除",
            icon: "trash",
            danger: true,
            confirm: {
              verb: "删除",
              // 批量确认的 target 由调用方拼：只有它知道选中的是什么、有几个。
              target: `选中的 ${count} 个模型服务`,
              consequence: "删除后不可恢复，这一批的密钥与调用记录一并清除。",
              onConfirm: () => setCount(0),
            },
          },
        ]}
      />
    </div>
  );
}

function FieldTierDemo() {
  return (
    <Row label="三档并排：identity / details 默认展开，advanced 默认折叠">
      <div className="flex w-full max-w-content-narrow-lg flex-col gap-md">
        <FieldTier tier="identity" hint="决定这条记录是什么，创建后多半改不了">
          <div className="flex flex-col gap-2xs">
            <Label htmlFor="preview-ft-code">接入代号</Label>
            <Input id="preview-ft-code" placeholder="例如：openai-main" />
          </div>
        </FieldTier>
        <FieldTier tier="details" hint="影响展示与运营，改了不动身份">
          <div className="flex flex-col gap-2xs">
            <Label htmlFor="preview-ft-note">备注</Label>
            <Textarea id="preview-ft-note" rows={2} />
          </div>
        </FieldTier>
        <FieldTier tier="advanced" hint="少用、易错、或有副作用">
          <div className="flex flex-col gap-2xs">
            <Label htmlFor="preview-ft-timeout">超时（毫秒）</Label>
            <Input id="preview-ft-timeout" placeholder="30000" />
          </div>
        </FieldTier>
      </div>
    </Row>
  );
}

function DialogFormDemo() {
  const [open, setOpen] = React.useState(false);
  const [danger, setDanger] = React.useState(false);
  const [size, setSize] = React.useState<"sm" | "md" | "lg">("md");
  const openWith = (nextSize: "sm" | "md" | "lg", nextDanger: boolean) => {
    setSize(nextSize);
    setDanger(nextDanger);
    setOpen(true);
  };
  return (
    <Row specification label="三档宽度 × 两种提交语气；提交中两侧按钮同时禁用">
      {(["sm", "md", "lg"] as const).map((s) => (
        <Button key={s} variant="outline" onClick={() => openWith(s, false)}>
          size={s}
        </Button>
      ))}
      <Button variant="outline" onClick={() => openWith("md", true)}>
        危险提交
      </Button>
      <DialogForm
        open={open}
        onOpenChange={setOpen}
        danger={danger}
        size={size}
        title={danger ? "删除模型接入" : "新建模型接入"}
        description={
          danger
            ? "删除后调用凭据立即失效，且不可恢复。"
            : "填写供给方与配额，保存后立即生效。"
        }
        submitLabel={danger ? "确认删除" : "保存"}
        onSubmit={(e) => {
          e.preventDefault();
          setOpen(false);
        }}
      >
        <div className="flex flex-col gap-2xs">
          <Label htmlFor="preview-df-name">名称</Label>
          <Input id="preview-df-name" placeholder="例如：主力推理通道" />
        </div>
        <div className="flex flex-col gap-2xs">
          <Label htmlFor="preview-df-note">备注</Label>
          <Textarea id="preview-df-note" rows={3} />
        </div>
      </DialogForm>
    </Row>
  );
}

function PaginationDemo() {
  const total = 168;
  const [page, setPage] = React.useState(3);
  const [pageSize, setPageSize] = React.useState(20);
  return (
    <div id="c-DataPagination" className="w-full">
      <Pagination
        aria-label="表格分页"
        page={page}
        pageCount={Math.ceil(total / pageSize)}
        total={total}
        countLabel={`共 ${total} 条记录`}
        firstLabel="首页"
        previousLabel="上一页"
        nextLabel="下一页"
        lastLabel="末页"
        pageSize={pageSize}
        pageSizeLabel="每页条数"
        pageSizeOptionTemplate="每页 {size} 条"
        onPageSizeChange={(size) => {
          setPageSize(size);
          setPage(1);
        }}
        onPageChange={setPage}
      />
    </div>
  );
}

function FilterPopoverDemo() {
  const [value, setValue] = React.useState<FilterValue>({
    providerId: ["github"],
  });
  return (
    <Row label="常用维度留在工具行做下拉框；取值多的维度收进贴着按钮的气泡，勾一下就生效">
      <FilterBar
        className="w-full"
        search={<Input className="w-56" placeholder="搜索能力…" />}
        onReset={() => setValue({})}
      >
        <Select defaultValue="all">
          <SelectTrigger className="w-32" aria-label="类型">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">全部类型</SelectItem>
            <SelectItem value="skill">技能</SelectItem>
            <SelectItem value="connector">连接器</SelectItem>
          </SelectContent>
        </Select>
        <FilterPopover
          label="更多筛选"
          confirmLabel="确定"
          clearLabel="清空"
          emptyLabel="暂无可选值"
          value={value}
          onChange={setValue}
          facets={[
            {
              id: "providerId",
              label: "来源",
              /* 线上同形数据（runos capability-facets，2026-09-15）：31 个来源里取前 31。 */
              options: [
                { value: "github", label: "github", count: 432 },
                { value: "sandbaseai", label: "sandbaseai", count: 99 },
                { value: "k-dense-ai", label: "k-dense-ai", count: 86 },
                { value: "opensensenova", label: "opensensenova", count: 76 },
                { value: "mattpocock", label: "mattpocock", count: 37 },
                { value: "yusufkaraaslan", label: "yusufkaraaslan", count: 26 },
                { value: "addyosmani", label: "addyosmani", count: 25 },
                { value: "sanjay3290", label: "sanjay3290", count: 24 },
                { value: "anthropics", label: "anthropics", count: 13 },
                { value: "iofficeai", label: "iofficeai", count: 11 },
                { value: "openai", label: "openai", count: 8 },
                { value: "nexu-io", label: "nexu-io", count: 7 },
                { value: "kepano", label: "kepano", count: 6 },
                { value: "testdino-hq", label: "testdino-hq", count: 6 },
                { value: "bodycheck", label: "bodycheck", count: 2 },
                { value: "failover", label: "failover", count: 2 },
                { value: "fokkyp", label: "fokkyp", count: 2 },
                { value: "lambdatest", label: "lambdatest", count: 2 },
                { value: "microsoft", label: "microsoft", count: 2 },
                { value: "obra", label: "obra", count: 2 },
                { value: "runos", label: "runos", count: 2 },
                { value: "serpapi", label: "serpapi", count: 2 },
                { value: "browser-act", label: "browser-act", count: 1 },
                { value: "cathrynlavery", label: "cathrynlavery", count: 1 },
                { value: "credcheck", label: "credcheck", count: 1 },
                { value: "deusyu", label: "deusyu", count: 1 },
                { value: "drift", label: "drift", count: 1 },
                { value: "joeseesun", label: "joeseesun", count: 1 },
                { value: "johell1ns", label: "johell1ns", count: 1 },
                { value: "lackeyjb", label: "lackeyjb", count: 1 },
                { value: "markitdown", label: "markitdown", count: 1 },
              ],
            },
            {
              id: "tag",
              label: "标签",
              description: "全部命中",
              options: [
                { value: "preset", label: "preset", count: 879 },
                {
                  value: "preset-default",
                  label: "preset-default",
                  count: 571,
                },
                {
                  value: "preset-optional",
                  label: "preset-optional",
                  count: 307,
                },
                { value: "analysis", label: "analysis", count: 172 },
                { value: "research", label: "research", count: 132 },
                { value: "testing", label: "testing", count: 112 },
                { value: "search", label: "search", count: 92 },
                { value: "writing", label: "writing", count: 92 },
                { value: "chinese", label: "chinese", count: 73 },
                { value: "excel", label: "excel", count: 59 },
                { value: "social", label: "social", count: 55 },
                { value: "report", label: "report", count: 45 },
                { value: "data", label: "data", count: 37 },
                { value: "chart", label: "chart", count: 35 },
                { value: "browser", label: "browser", count: 32 },
                { value: "pdf", label: "pdf", count: 26 },
                { value: "academic", label: "academic", count: 25 },
                { value: "golden", label: "golden", count: 24 },
                { value: "phase2", label: "phase2", count: 24 },
                { value: "tests", label: "tests", count: 24 },
                { value: "qdrant", label: "qdrant", count: 23 },
                { value: "audio", label: "audio", count: 22 },
                { value: "engineering", label: "engineering", count: 22 },
                { value: "mcp", label: "mcp", count: 22 },
                { value: "generator", label: "generator", count: 20 },
                { value: "pptx", label: "pptx", count: 20 },
                { value: "create", label: "create", count: 19 },
                { value: "review", label: "review", count: 18 },
                { value: "docx", label: "docx", count: 17 },
                { value: "template", label: "template", count: 17 },
              ],
            },
          ]}
        />
      </FilterBar>
    </Row>
  );
}

function DrawerDemo() {
  const [side, setSide] = React.useState<"right" | "left" | null>(null);
  const open = side !== null;
  const setOpen = (next: boolean) => {
    if (!next) setSide(null);
  };
  return (
    <Row>
      {(["right", "left"] as const).map((s) => (
        <Button key={s} variant="outline" onClick={() => setSide(s)}>
          打开 Drawer（side={s}）
        </Button>
      ))}
      <Drawer
        open={open}
        side={side ?? "right"}
        onClose={() => setOpen(false)}
        title="模型详情"
        description={`${side === "left" ? "左" : "右"}侧滑出，Esc 或点击遮罩关闭。`}
        footer={
          <>
            <Button variant="outline" onClick={() => setOpen(false)}>
              取消
            </Button>
            <Button onClick={() => setOpen(false)}>保存</Button>
          </>
        }
      >
        <p className="text-body-small text-muted-foreground">
          页眉页脚结构固定，内容区由 children 承担。
        </p>
      </Drawer>
    </Row>
  );
}

function ToastDemo() {
  const { toast } = useToast();
  return (
    <Row label="六档语气；danger 用 assertive 播报，其余 polite">
      {TONES.map((tone) => (
        <Button
          key={tone}
          variant="outline"
          onClick={() =>
            toast({
              tone,
              title: `${tone} 通知`,
              description: "示例通知。",
              duration: 0,
              actionProps: { children: "查看", onClick: () => undefined },
            })
          }
        >
          {tone}
        </Button>
      ))}
    </Row>
  );
}

/** 五档列数各摆一次：轴上写了几档，页面就得能数出几档。 */
function BarChartDemo() {
  // 30 天逐日用量的典型形状：有波峰、有零值日（零值留基线刻度）。
  const data = Array.from({ length: 30 }, (_, i) => {
    const day = i + 1;
    const value =
      day % 7 === 0 ? 0 : Math.round(40 + 60 * Math.abs(Math.sin(day / 3)));
    return {
      key: `d${day}`,
      label: `08-${String(day).padStart(2, "0")}`,
      value,
    };
  });
  // peakLabel 由调用方给（DS 零语言假设，件里不烧死中文）
  return (
    <div className="flex flex-col gap-xl">
      {(["horizontal", "stacked", "donut", "matrix"] as const).map(
        (variant) => (
          <BarChart
            key={variant}
            aria-label={variant}
            data={data.slice(0, 5)}
            variant={variant}
            series={[
              {
                key: "actual",
                label: "Actual",
                values: Object.fromEntries(
                  data
                    .slice(0, 5)
                    .map((d, i) => [d.key, i === 2 ? null : d.value]),
                ),
                references: Object.fromEntries(
                  data.slice(0, 5).map((d) => [d.key, d.value * 1.2]),
                ),
                referenceLabel: "Target",
              },
              ...(variant === "stacked" || variant === "matrix"
                ? [
                    {
                      key: "other",
                      label: "Other",
                      values: Object.fromEntries(
                        data.slice(0, 5).map((d) => [d.key, d.value * 0.4]),
                      ),
                    },
                  ]
                : []),
            ]}
          />
        ),
      )}
      <BarChart aria-label="近 30 天用量" data={data} peakLabel="Peak" />
      <BarChart
        aria-label="Comparable series"
        data={data.slice(0, 5)}
        series={[
          {
            key: "actual",
            label: "Actual",
            values: Object.fromEntries(
              data.slice(0, 5).map((d, i) => [d.key, i === 2 ? null : d.value]),
            ),
            references: Object.fromEntries(
              data.slice(0, 5).map((d) => [d.key, d.value * 1.2]),
            ),
          },
          {
            key: "target",
            label: "Target",
            values: Object.fromEntries(
              data.slice(0, 5).map((d) => [d.key, d.value * 1.2]),
            ),
          },
        ]}
      />
      <BarChart
        aria-label="Series trend"
        data={data.slice(0, 5)}
        variant="line"
        series={[
          {
            key: "a",
            label: "A",
            values: Object.fromEntries(
              data.slice(0, 5).map((d, i) => [d.key, i === 2 ? null : d.value]),
            ),
          },
          {
            key: "b",
            label: "B",
            values: Object.fromEntries(
              data.slice(0, 5).map((d) => [d.key, d.value * 0.8]),
            ),
          },
        ]}
      />
    </div>
  );
}

function StageProgressDemo() {
  const [step, setStep] = React.useState(1);
  return (
    <Stack>
      <StageProgress
        label="Sample task progress"
        percent={step * 25}
        running={step > 0 && step < 4}
        stages={["Prepare", "Review", "Execute", "Finish"].map(
          (label, index) => ({
            id: label,
            label,
            state:
              index < step
                ? "complete"
                : index === step
                  ? "current"
                  : "pending",
          }),
        )}
      />
      <Row label="Local preview controls">
        <Button
          variant="outline"
          disabled={step === 0}
          onClick={() => setStep(0)}
        >
          Reset
        </Button>
        <Button
          disabled={step === 4}
          onClick={() => setStep((value) => Math.min(4, value + 1))}
        >
          Advance
        </Button>
      </Row>
    </Stack>
  );
}

function ConversationPanelDemo() {
  const [sidebarOpen, setSidebarOpen] = React.useState(true);
  const [draft, setDraft] = React.useState("");
  const [sample, setSample] = React.useState(true);
  const [messages, setMessages] = React.useState<string[]>([]);
  const [files, setFiles] = React.useState<string[]>([]);
  const workspaceInput = React.useRef<HTMLTextAreaElement>(null);

  return (
    <div className="grid w-full min-w-0 gap-lg lg:grid-cols-2">
      {(["小影", "超级小影"] as const).map((title) => {
        const sidebar = title === "小影";
        return (
          <ConversationPanelExample
            key={title}
            title={title}
            open={!sidebar || sidebarOpen}
            onOpenChange={sidebar ? setSidebarOpen : undefined}
            onOpenWorkspace={
              sidebar ? () => workspaceInput.current?.focus() : undefined
            }
            inputRef={sidebar ? undefined : workspaceInput}
            draft={draft}
            setDraft={setDraft}
            sample={sample}
            messages={messages}
            files={files}
            setFiles={setFiles}
            onSelectSample={(show) => {
              setSample(show);
              setMessages([]);
            }}
            onSend={() => {
              if (!draft.trim()) return;
              setMessages((items) => [...items, draft.trim()]);
              setDraft("");
              setFiles([]);
            }}
          />
        );
      })}
    </div>
  );
}

function ConversationPanelExample({
  title,
  open,
  onOpenChange,
  onOpenWorkspace,
  inputRef,
  draft,
  setDraft,
  sample,
  messages,
  files,
  setFiles,
  onSelectSample,
  onSend,
}: {
  title: "小影" | "超级小影";
  open: boolean;
  onOpenChange: ((open: boolean) => void) | undefined;
  onOpenWorkspace: (() => void) | undefined;
  inputRef: React.Ref<HTMLTextAreaElement> | undefined;
  draft: string;
  setDraft: (text: string) => void;
  sample: boolean;
  messages: readonly string[];
  files: readonly string[];
  setFiles: (files: string[]) => void;
  onSelectSample: (show: boolean) => void;
  onSend: () => void;
}) {
  const [wide, setWide] = React.useState(false);
  const [historyOpen, setHistoryOpen] = React.useState(false);
  const [operation, setOperation] = React.useState("待确认");
  const transcript = React.useRef<HTMLDivElement>(null);
  React.useEffect(() => {
    const viewport = transcript.current;
    if (viewport) viewport.scrollTop = viewport.scrollHeight;
  }, [messages.length, sample]);
  const sidebar = title === "小影";
  return (
    <div className="flex h-120 min-w-0 items-start justify-center">
      {!open && (
        <Button
          className="m-md"
          variant="outline"
          onClick={() => onOpenChange?.(true)}
        >
          打开小影
        </Button>
      )}
      <div
        className={cn(
          "flex h-full min-w-0",
          open ? "w-full" : "w-0",
          !wide && "max-w-panel-sm",
        )}
      >
        <ShellPanelDock
          open={open}
          width="full"
          aria-label={title + "对话框"}
          className={open ? "rounded-lg border border-border" : undefined}
        >
          <ShellPanelToolbar
            variant="conversation"
            title={title}
            lead={<AgentAvatar size="md" state="completed" />}
            titleAside={
              <span className="text-body-small text-muted-foreground">
                逐项确认
              </span>
            }
            overflowLabel="更多对话操作"
            actions={
              <>
                <ShellIconButton
                  icon="plus"
                  label="新对话"
                  onClick={() => onSelectSample(false)}
                />
                <Popover open={historyOpen} onOpenChange={setHistoryOpen}>
                  <PopoverTrigger
                    render={<ShellIconButton icon="list" label="对话历史" />}
                  />
                  <PopoverContent align="end" width="sm" aria-label="对话历史">
                    <ShellPanelRow
                      label="今天的工作安排"
                      active={sample}
                      onClick={() => {
                        onSelectSample(true);
                        setOperation("待确认");
                        setHistoryOpen(false);
                      }}
                    />
                  </PopoverContent>
                </Popover>
                <ShellIconButton
                  icon="arrow-left-right"
                  label={wide ? "切换窄幅" : "切换宽幅"}
                  onClick={() => setWide(!wide)}
                />
                {onOpenWorkspace && (
                  <ShellIconButton
                    icon="workspace"
                    label="打开超级小影"
                    onClick={onOpenWorkspace}
                  />
                )}
                {onOpenChange && (
                  <ShellIconButton
                    icon="x"
                    label="关闭对话面板"
                    onClick={() => onOpenChange(false)}
                  />
                )}
              </>
            }
          />
          <ShellPanelContext lead={<Icon name="map-pin" size="sm" />}>
            对话范围：default workspace
          </ShellPanelContext>
          <ConversationTranscript ref={transcript} aria-label={title}>
            {sample && (
              <>
                <ConversationMessage role="user" author="你">
                  帮我看看今天的工作安排。
                </ConversationMessage>
                <ConversationMessage
                  role="assistant"
                  author="小影"
                  footer={
                    sidebar && (
                      <ConversationProgress>
                        正在整理工作安排
                      </ConversationProgress>
                    )
                  }
                >
                  今天有两项工作待处理。我可以先帮你梳理优先级。
                </ConversationMessage>
                {!sidebar && (
                  <>
                    <ConversationMessage role="user" author="你">
                      把月度复盘交给林晓。
                    </ConversationMessage>
                    <ConversationOperation
                      title="确认业务操作"
                      summary="将「月度复盘」的负责人改为林晓。"
                      status={operation}
                      tone={operation === "待确认" ? "warning" : "neutral"}
                      actions={
                        operation === "待确认" && (
                          <>
                            <Button onClick={() => setOperation("已确认")}>
                              确认执行
                            </Button>
                            <Button
                              variant="outline"
                              onClick={() => setOperation("已拒绝")}
                            >
                              拒绝
                            </Button>
                          </>
                        )
                      }
                    />
                  </>
                )}
              </>
            )}
            {messages.map((message, index) => (
              <ConversationMessage key={index} role="user" author="你">
                {message}
              </ConversationMessage>
            ))}
          </ConversationTranscript>
          <form
            className="shrink-0 p-md"
            onSubmit={(event) => {
              event.preventDefault();
              onSend();
            }}
          >
            <ConversationComposer aria-label="消息输入区">
              {files.length > 0 && (
                <InputGroupAddon align="block-start">
                  {files.join("、")}
                </InputGroupAddon>
              )}
              <InputGroupTextarea
                ref={inputRef}
                aria-label={title + "消息"}
                placeholder={"给" + title + "发消息"}
                rows={2}
                value={draft}
                onChange={(event) => setDraft(event.target.value)}
              />
              <ConversationComposerActions
                leading={
                  <>
                    <FileTrigger
                      variant="ghost"
                      size="icon-default"
                      multiple
                      onSelect={(picked) =>
                        setFiles(picked.map((file) => file.name))
                      }
                    >
                      <Icon name="plus" size="sm" />
                      <span className="sr-only">上传附件</span>
                    </FileTrigger>
                    <Popover>
                      <PopoverTrigger
                        render={
                          <Button type="button" variant="ghost">
                            <Icon name="magic-wand" size="sm" />
                            技能
                          </Button>
                        }
                      />
                      <PopoverContent align="start" width="sm">
                        可用技能由产品配置。
                      </PopoverContent>
                    </Popover>
                  </>
                }
                trailing={
                  <>
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon-default"
                      aria-label="模型与路由设置"
                      aria-disabled="true"
                      title="模型与路由设置，规划中"
                    >
                      <Icon name="settings" size="sm" />
                    </Button>
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon-default"
                      aria-label="语音输入"
                      aria-disabled="true"
                      title="语音输入，规划中"
                    >
                      <Icon name="microphone" size="sm" />
                    </Button>
                    <Button
                      type="submit"
                      size="icon-default"
                      aria-label="发送"
                      disabled={!draft.trim()}
                    >
                      <Icon name="arrow-up" size="sm" />
                    </Button>
                  </>
                }
              />
            </ConversationComposer>
          </form>
        </ShellPanelDock>
      </div>
    </div>
  );
}

function MetricSummaryDemo() {
  const [active, setActive] = React.useState("all");
  return (
    <ViewHeader
      title={"\u5e74\u5ea6\u89c4\u5212"}
      description={
        <MetricSummary
          aria-label={"\u89c4\u5212\u7edf\u8ba1\u793a\u4f8b"}
          items={[
            {
              id: "all",
              label: "\u5171\u8ba1",
              value: 7,
              unit: "\u9879",
              hint: "\u6309\u5f53\u524d\u5217\u8868\u7edf\u8ba1\uff0c\u53ef\u5207\u56de\u5168\u90e8\u6761\u76ee",
              active: active === "all",
              onActivate: () => setActive("all"),
            },
            {
              id: "running",
              label: "\u6267\u884c\u4e2d",
              value: 6,
              unit: "\u9879",
              hint: "\u53ea\u7edf\u8ba1\u5f53\u524d\u72b6\u6001\u4e3a\u6267\u884c\u4e2d\u7684\u9879\u76ee",
              active: active === "running",
              onActivate: () => setActive("running"),
            },
            {
              id: "pending",
              label: "\u5f85\u53d1\u5e03",
              value: 2,
              unit: "\u9879",
              active: active === "pending",
              onActivate: () => setActive("pending"),
            },
            {
              id: "included",
              label: "\u5df2\u7eb3\u5165\u5e74\u5ea6\u89c4\u5212",
              value: 6,
              unit: "\u9879",
            },
            {
              id: "history",
              label: "\u5386\u53f2\u7248\u672c",
              value: 12,
              unit: "\u9879",
              href: "#c-MetricSummary",
            },
            {
              id: "zero",
              label: "\u5df2\u5b8c\u6210",
              value: 0,
              unit: "\u9879",
              onActivate: () => setActive("zero"),
              active: active === "zero",
            },
            {
              id: "unknown",
              label: "\u672a\u8bfb\u53d6",
              value: null,
              href: "#unavailable",
            },
          ]}
        />
      }
    />
  );
}

function MetricGridDemo() {
  const items: MetricGridItem[] = [
    {
      id: "calls",
      label: "调用总数",
      value: "1,284,930",
      icon: "graph" as const,
      trend: "+12.4%",
      trendTone: "success" as const,
      tone: "info" as const,
    },
    {
      id: "tokens",
      label: "消耗 token",
      value: "8.42 亿",
      icon: "database" as const,
      trend: "+3.1%",
      trendTone: "neutral" as const,
      tone: "brand" as const,
    },
    {
      id: "latency",
      label: "P95 时延",
      value: "412 ms",
      icon: "clock" as const,
      trend: "+86 ms",
      trendTone: "warning" as const,
      tone: "warning" as const,
    },
    {
      id: "errors",
      label: "错误率",
      value: "0.42%",
      icon: "warning" as const,
      trend: "-0.1%",
      trendTone: "success" as const,
      tone: "success" as const,
    },
    {
      id: "cost",
      label: "本月费用",
      value: "¥12,480",
      icon: "chart-bar" as const,
      tone: "neutral" as const,
    },
    {
      id: "quota",
      label: "配额余量",
      value: "63%",
      icon: "chart-bar" as const,
      tone: "danger" as const,
    },
  ];
  return (
    <div className="flex w-full flex-col gap-lg">
      <Row label="Continuous strip / 3 or 4 metrics" stack>
        <MetricGrid layout="strip" columns={3} items={items.slice(0, 3)} />
        <MetricGrid layout="strip" columns={4} items={items.slice(0, 4)} />
      </Row>
      <Row label="Summary layout / optional home block" stack>
        <MetricGrid
          layout="summary"
          aria-label="Product overview metrics"
          items={items.slice(0, 4)}
        />
      </Row>
      {/* 无图标：不传 icon 即可，不再是一个 variant 档位。 */}
      <Row label="无图标 columns=6" stack>
        <MetricGrid
          className="w-full"
          columns={6}
          items={items.map(({ icon: _icon, ...rest }) => rest)}
        />
      </Row>
      {([2, 3, 4, 5, 6] as const).map((columns) => (
        <Row key={columns} label={`columns=${columns}`} stack>
          <MetricGrid
            className="w-full"
            columns={columns}
            items={items.slice(0, columns)}
          />
        </Row>
      ))}
    </div>
  );
}

/* ── 批 R 补登记的样例 ───────────────────────────────────────── */

function ActionButtonDemo() {
  return (
    <div className="flex flex-col gap-md">
      <Row label="默认32px / body-default14px · 表格及页面直接操作">
        <ActionButton icon="edit" variant="ghost">
          编辑
        </ActionButton>
        <ActionButton icon="download" variant="outline">
          导出
        </ActionButton>
        <ActionButton
          icon="trash"
          variant="destructive"

          confirmExempt="预览面示例，不接真实动作"
        >
          删除
        </ActionButton>
      </Row>
      <Row label="禁用">
        <ActionButton icon="edit" variant="ghost" disabled>
          编辑
        </ActionButton>
      </Row>
    </div>
  );
}

function FactListDemo() {
  return (
    <div className="flex flex-col gap-md">
      <Row label="FactList（若干条，值可带色调）" stack>
        <div className="w-full max-w-panel-sm">
          <FactList
            facts={[
              { label: "订阅套餐", value: "专业版", icon: "squares-four" },
              {
                label: "本期用量",
                value: "82%",
                tone: "warning",
                icon: "chart-bar",
              },
              {
                label: "欠费金额",
                value: "¥1,240.00",
                tone: "danger",
                icon: "receipt",
              },
              { label: "下次续费", value: "2026-09-01", icon: "calendar" },
            ]}
          />
        </div>
      </Row>
      <Row label="LabeledValue（单条）" stack>
        <LabeledValue label="工作区" value="平台运维" />
        <LabeledValue
          label="合规状态"
          value="已通过"
          tone="success"
          valueTag="2026-07"
        />
      </Row>
    </div>
  );
}

function MetricListCardDemo() {
  return (
    <div className="grid gap-md sm:grid-cols-2">
      <MetricListCard
        title="服务可用性"
        description="过去 30 天，按分钟采样"
        icon="waveform"
        tone="success"
        metrics={[
          { key: "uptime", value: "99.98%", label: "可用率" },
          { key: "incidents", value: "2", label: "事件" },
          { key: "mttr", value: "18m", label: "平均恢复" },
        ]}
        footer="更新于 5 分钟前"
        footerActions={<Button variant="ghost">查看明细</Button>}
      />
      <MetricListCard
        title="计量与结算"
        icon="receipt"
        tone="warning"
        note="本期有 1 张发票逾期未付，续费前需结清。"
        metrics={[
          { key: "usage", value: "1.2M", label: "调用次数" },
          { key: "amount", value: "¥8,430", label: "本期应付" },
        ]}
      />
      <MetricListCard
        title="无图标长标题与常驻操作"
        description="标题、读数、底部信息保持同一左边缘"
        actions={<Button variant="outline">查看明细</Button>}
        metrics={[
          { key: "requests", value: "12,480", label: "调用次数" },
          { key: "success", value: "99.9%", label: "成功率" },
        ]}
        footer="更新于 5 分钟前"
        footerActions={<Button variant="ghost">更多操作</Button>}
      />
    </div>
  );
}

function PanelCardDemo() {
  return (
    <div className="grid gap-md sm:grid-cols-2">
      <PanelCard
        title="最近变更"
        description="仅显示影响生产的条目"
        icon="clock-counter-clockwise"
        action={
          <Button variant="ghost" size="default">
            全部
          </Button>
        }
      >
        <PanelList>
          <PanelItem
            lead={
              <Badge shape="circle" size="default" aria-label="记录 1">
                1
              </Badge>
            }
            main="调整网关限流阈值"
            trail={
              <span className="text-body-small text-muted-foreground">
                08-05
              </span>
            }
          />
          <PanelItem
            lead={
              <Badge shape="circle" size="default" aria-label="记录 2">
                2
              </Badge>
            }
            main="主库只读演练"
            trail={
              <span className="text-body-small text-muted-foreground">
                08-03
              </span>
            }
          />
        </PanelList>
      </PanelCard>
      <PanelCard title="待处理" icon="warning" tone="warning">
        <PanelList empty="没有待处理事项。">{null}</PanelList>
      </PanelCard>
    </div>
  );
}

function ViewModeSwitchDemo() {
  const [mode, setMode] = React.useState<"list" | "cards">("list");
  return (
    <div className="flex flex-col gap-md">
      <Row label="统一直角接缝视图">
        <ViewModeSwitch
          value={mode}
          onChange={setMode}
          ariaLabel="直角接缝视图"
        />
      </Row>
      <Row label="接缝直角 · 卡片档禁用并说明原因">
        <ViewModeSwitch
          value="list"
          onChange={() => {}}
          cardsDisabledReason="卡片视图正在退役，仅保留入口"
        />
      </Row>
    </div>
  );
}

function ShellLayoutDemo() {
  return (
    <div className="h-96 overflow-hidden rounded-md border border-border">
      <ShellViewport
        sidebarMode="expanded"
        header={
          <ShellHeader
            height="xl"
            leading={<span className="text-label-lg">标识区</span>}
            center={
              <span className="text-body-small text-muted-foreground">
                中槽
              </span>
            }
            trailing={<span className="text-label-lg">工具区</span>}
          />
        }
        sidebar={
          <ShellSidebarFrame mode="expanded">
            <ShellContentRegion className="text-body-small text-muted-foreground">
              侧栏
            </ShellContentRegion>
          </ShellSidebarFrame>
        }
      >
        <ShellPageContainer>
          <div className="rounded-md border border-dashed border-border p-lg text-body-small text-muted-foreground">
            内容区：封顶行宽 + clamp 留白
          </div>
        </ShellPageContainer>
      </ShellViewport>
    </div>
  );
}

function ShellBootScreenDemo() {
  return (
    <div className="relative h-64 overflow-hidden rounded-md border border-border">
      {/* 延迟调到 0，否则预览面里看不到这一屏（真实默认 250ms）。 */}
      <ShellBootScreen
        label="Brand"
        description="正在确认登录状态"
        delayMs={0}
      />
    </div>
  );
}

function ShellLauncherDemo() {
  const [current, setCurrent] = React.useState("home");
  const item = (key: string, label: string, icon: IconName, count: string) => ({
    key,
    label,
    icon,
    active: current === key,
    tags: [{ key: "count", label: count, hot: key === "opportunities" }],
  });
  return (
    <Row label="分组导航 · 顶部快捷入口 / 功能分组 / 条目标签组">
      <ShellLauncher
        onSelect={setCurrent}
        buttonLabel="功能域"
        panelLabel="功能导航"
        items={[
          {
            key: "home",
            label: "首页",
            icon: "home",
            active: current === "home",
          },
          {
            key: "dashboard",
            label: "数据大屏",
            icon: "chart-bar",
            external: true,
          },
          {
            key: "analysis",
            label: "赋能分析",
            icon: "chart-line",
            external: true,
          },
        ]}
        groups={[
          {
            key: "strategy",
            label: "战略规划",
            items: [
              item("market", "市场战略", "buildings", "7"),
              item("solutions", "解决方案", "squares-four", "8"),
            ],
          },
          {
            key: "operations",
            label: "业务运营",
            items: [
              item("customers", "客户管理", "users", "24"),
              item("opportunities", "商机管理", "sparkles", "80"),
            ],
          },
          {
            key: "delivery",
            label: "交付协作",
            items: [
              item("projects", "项目交付", "workspace", "6 / 6"),
              item("billing", "回款管理", "wallet", "10 / 16"),
            ],
          },
          {
            key: "administration",
            label: "组织管理",
            items: [
              item("members", "成员管理", "users", "32"),
              item("resources", "资源与账单", "database", "2"),
            ],
          },
        ]}
      />
    </Row>
  );
}

function ShellScopePanelDemo() {
  const [scope, setScope] = React.useState("ruyin-default");
  return (
    <ShellPanelSurface>
      <ShellScopePanel
        ariaLabel="切换租户与工作空间"
        value={scope}
        onSelect={setScope}
        groups={PREVIEW_SCOPE_GROUPS}
      />
    </ShellPanelSurface>
  );
}

/**
 * TenantPanel 六个条目都能点，去向是租户控制台的对应页面（owner 2026-09-25）。
 * DS 不认识任何控制台地址，链接由产品侧给；预览用 hash 路径示意，点了不离开
 * 预览页。产品侧换成各自控制台的真实路由（配合 `linkComponent`）。
 */
const TENANT_CONSOLE = "#/console/tenant";

function ShellPanelDemo() {
  const { userPanel, switchScopeEntry, scopeLabel } = useFigmaUserPanel();
  const organization = scopeLabel === "如影";
  const workspaceName = organization ? "默认工作区" : "个人工作区";
  const shared = {
    header: {
      lead: organization ? "logo" : "icon",
      ...(organization
        ? { avatarSrc: tenantDefaultLogoSrc, avatarAlt: "如影组织Logo" }
        : {}),
      icon: organization ? "buildings" : "building-office",
      title: organization ? "如影智能科技有限公司" : "个人租户",
      titleAside: <Badge>{organization ? "组织" : "个人"}</Badge>,
      metaRows: [{ key: "workspace", content: workspaceName }],
    },
    resourcesTitle: "资源",
    resources: [
      {
        icon: "sparkles",
        label: "AI 点数",
        description: "工作区共享额度",
        value: "1,000",
        unit: "分",
        percent: 30,
        valueLabel: "已用 300 分 · 30% · 2 个应用",
        href: `${TENANT_CONSOLE}/credits`,
        chevron: false,
      },
      {
        icon: "database",
        label: "存储容量",
        description: "工作区共享存储",
        value: "1,000",
        unit: "MB",
        percent: 30,
        valueLabel: "已用 300 MB · 30% · 2 个应用",
        href: `${TENANT_CONSOLE}/storage`,
        chevron: false,
      },
    ],
  } satisfies React.ComponentProps<typeof ShellResourcePanel>;
  return (
    <div className="flex flex-wrap items-start gap-lg">
      {(["management", "product"] as const).map((mode) => {
        const props = {
          ...shared,
          summary:
            mode === "management" ? (
              <ShellPanelSection title="账单">
                <ShellPanelRow
                  icon="wallet"
                  label="账户余额"
                  description="不含平台卡券"
                  value="200.00"
                  unit="RMB"
                  valueTone="strong"
                  href={`${TENANT_CONSOLE}/billing/balance`}
                  chevron={false}
                />
                <ShellPanelRow
                  icon="receipt"
                  label="本月账单"
                  description="2026/12"
                  value="100.00"
                  unit="RMB"
                  valueTone="strong"
                  href={`${TENANT_CONSOLE}/billing/invoices`}
                  chevron={false}
                />
              </ShellPanelSection>
            ) : undefined,
          actions: (
            <>
              {mode === "product" ? (
                <ShellPanelRow
                  icon="squares-four"
                  label="应用中心"
                  description="查看可用应用"
                  href="#applications"
                  newTab
                />
              ) : null}
              <ShellPanelRow
                icon="buildings"
                label="租户信息"
                description="查看租户资料与认证"
                href={`${TENANT_CONSOLE}/profile`}
                newTab
              />
              {switchScopeEntry}
            </>
          ),
        };
        return (
          <div
            key={mode}
            className="flex min-w-0 flex-col items-start gap-md"
            data-resource-panel-mode={mode}
          >
            <p className="text-title-default">
              {mode === "management"
                ? "管理版 · 资源与账单"
                : "产品版 · 资源与自定义入口"}
            </p>
            <div className="flex flex-wrap items-center gap-sm">
              <ShellResourceMenu
                {...props}
                trigger={{
                  icon: "buildings",
                  ...(organization ? { logoSrc: tenantDefaultLogoSrc } : {}),
                  label: scopeLabel,
                  contextLabel: workspaceName,
                  ariaLabel:
                    mode === "management"
                      ? "打开管理租户面板"
                      : "打开产品租户面板",
                }}
              />
              <ShellResourceMenu
                {...props}
                trigger={{
                  appearance: "compact",
                  label: scopeLabel,
                  ariaLabel: `简称入口：打开${mode === "management" ? "管理" : "产品"}租户面板，当前${scopeLabel}`,
                }}
              />
            </div>
            <ShellResourcePanel {...props} />
          </div>
        );
      })}
      <div className="flex min-w-0 flex-col gap-md">
        <p className="text-title-default">用户面板</p>
        <ShellUserPanel {...userPanel} />
      </div>
    </div>
  );
}

function IdentityInfoDemo() {
  return (
    <div className="flex flex-col gap-lg">
      <div className="flex flex-col gap-sm">
        <span className="text-label-small text-muted-foreground">
          Compact summary: 32px / Title default / Body small
        </span>
        <UserIdentityCompact
          name="Stone"
          secondary="Organization / Workspace"
          online
        />
        <TenantIdentityCompact
          name="Tenant Name"
          secondary="Organization / Workspace"
        />
        <UserIdentityCompact
          name="One connected account"
          secondary="Account, organization and workspace"
          markMode="icon"
        />
      </div>
      <div className="grid grid-cols-1 gap-sm sm:grid-cols-2">
        <div className="flex min-w-0 flex-col gap-xs">
          <span className="text-label-small text-muted-foreground">
            独立模式 · 租户
          </span>
          <TenantIdentity
            name="Tenant Name"
            logoSrc={tenantDefaultLogoSrc}
            secondary="组织 · 默认工作区"
            href="#tenant-details"
          />
        </div>
        <div className="flex min-w-0 flex-col gap-xs">
          <span className="text-label-small text-muted-foreground">
            独立模式 · 用户
          </span>
          <UserIdentity
            name="Stone"
            online
            secondary="默认头像 · 在线"
            href="#user-details"
          />
          <UserIdentity
            name="小影"
            secondary="设计协作"
            avatarSrc={agentAvatarSrc}
            href="#user-xiaoying"
          />
          <UserIdentity
            name="离线用户"
            secondary="默认头像 · 离线"
            online={false}
            href="#user-offline"
          />
        </div>
      </div>
      <div className="flex flex-col gap-sm">
        <span className="text-label-small text-muted-foreground">
          嵌入行模式 · 上行：上传／默认头像与Logo；下行：DS系统图标；整体链接
        </span>
        <p className="text-body">
          Tenant{" "}
          <TenantIdentityInline
            name="Tenant Name"
            logoSrc={tenantDefaultLogoSrc}
            href="#tenant-details"
          />{" "}
          and User{" "}
          <UserIdentityInline name="Stone" online href="#user-details" /> and{" "}
          <UserIdentityInline
            name="小影"
            avatarSrc={agentAvatarSrc}
            href="#user-xiaoying"
          />{" "}
          keep the avatar within one text line.
        </p>
        <p className="text-body">
          Tenant <TenantIdentityInline name="Tenant Name" markMode="icon" /> and
          User <UserIdentityInline name="小影" markMode="icon" /> stay aligned
          with body text.
        </p>
      </div>
    </div>
  );
}

function ShellSearchBoxDemo() {
  const [query, setQuery] = React.useState("");
  return (
    <Row label="点击短入口或按 Ctrl/⌘ + K 打开全局搜索面板" stack>
      <div className="w-overlay-xl">
        <ShellSearchBox
          query={query}
          onQueryChange={setQuery}
          labels={{
            placeholder: "搜索…",
            resultsLabel: "全局搜索",
            empty: "未找到相关结果",
            loading: "搜索中",
          }}
          initialGroups={[
            {
              key: "common",
              heading: "常用入口",
              items: [
                {
                  key: "overview",
                  label: "工作空间总览",
                  icon: "workspace",
                  onSelect: () => {},
                },
                {
                  key: "members",
                  label: "成员管理",
                  icon: "users",
                  onSelect: () => {},
                },
              ],
            },
          ]}
          groups={[
            {
              key: "tenants",
              heading: "租户",
              items: [
                {
                  key: "t1",
                  label: "示例科技",
                  description: "TEN-000123",
                  icon: "buildings",
                  onSelect: () => {},
                },
              ],
            },
            {
              key: "orders",
              heading: "订单",
              items: [
                {
                  key: "o1",
                  label: "专业版年付",
                  description: "ORD-000481",
                  meta: "¥12,000",
                  onSelect: () => {},
                },
              ],
            },
          ]}
        />
      </div>
    </Row>
  );
}

function ShellSidebarNavDemo() {
  const [collapsed, setCollapsed] = React.useState(false);
  return (
    <div className="h-96 overflow-hidden rounded-md border border-border">
      <ShellSidebarFrame mode={collapsed ? "collapsed" : "expanded"}>
        <ShellSidebarNav
          domainName="平台自治域"
          collapsed={collapsed}
          onToggleCollapsed={() => setCollapsed((v) => !v)}
          isActive={(href) => href === "/service-monitor"}
          sections={[
            {
              title: "运行保障",
              items: [
                {
                  href: "/service-monitor",
                  label: "服务监控",
                  icon: "waveform",
                },
                { href: "/platform-jobs", label: "平台作业", icon: "stack" },
                {
                  href: "/maintenance-windows",
                  label: "维护窗口",
                  icon: "timer",
                },
              ],
            },
            {
              title: "能力模块",
              items: [{ href: "/atlas", label: "模型平台", icon: "cpu" }],
            },
          ]}
        />
      </ShellSidebarFrame>
    </div>
  );
}

function ControlledShellDemo() {
  const [query, setQuery] = React.useState("");
  const [selected, setSelected] = React.useState("");
  return (
    <div className="flex w-full flex-col gap-md">
      <ShellSearchField
        value={query}
        label="Find"
        closeLabel="Close"
        onChange={setQuery}
        onClose={() => setQuery("")}
        onSubmit={() => setSelected(query)}
      />
      <ShellSearchResults
        title="Results"
        items={query ? [{ id: "result", label: query }] : []}
        onSelect={() => setSelected(query)}
      />
      <p className="text-body-small">{selected || "No selection"}</p>
      <ShellScrollFeedback visible={false} atEnd={false} scrollLabel="Down" />
      <p className="text-body-small">
        Viewport feedback is exercised in the controlled-shell browser fixture;
        hidden here to avoid overlaying the preview page.
      </p>
    </div>
  );
}

function StandardActionMenuDemo() {
  const [lastAction, setLastAction] = React.useState("尚未操作");
  const items = [
    {
      id: "view",
      label: "查看详情",
      icon: "eye" as const,
      group: "access",
      href: "#c-ActionMenu",
    },
    {
      id: "open",
      label: "在新窗口打开",
      icon: "external-link" as const,
      group: "access",
      href: "https://base-ui.com/react/components/menu",
      target: "_blank" as const,
    },
    {
      id: "edit",
      label: "编辑",
      icon: "edit" as const,
      group: "modify",
      onSelect: () => setLastAction("编辑"),
    },
    {
      id: "rename",
      label: "重命名",
      icon: "text-t" as const,
      group: "modify",
      onSelect: () => setLastAction("重命名"),
    },
    {
      id: "copy",
      label: "复制",
      icon: "copy" as const,
      group: "share",
      onSelect: () => setLastAction("复制"),
    },
    {
      id: "duplicate",
      label: "创建副本",
      icon: "copy" as const,
      group: "share",
      onSelect: () => setLastAction("创建副本"),
    },
    {
      id: "copy-link",
      label: "复制链接",
      icon: "link" as const,
      group: "share",
      onSelect: () => setLastAction("复制链接"),
    },
    {
      id: "up",
      label: "上移",
      icon: "arrow-up" as const,
      group: "order",
      onSelect: () => setLastAction("上移"),
    },
    {
      id: "down",
      label: "下移",
      icon: "arrow-down" as const,
      group: "order",
      disabled: true,
      hint: "已位于末尾",
    },
    {
      id: "top",
      label: "移至顶部",
      icon: "arrow-line-up" as const,
      group: "order",
      onSelect: () => setLastAction("移至顶部"),
    },
    {
      id: "bottom",
      label: "移至底部",
      icon: "arrow-line-down" as const,
      group: "order",
      onSelect: () => setLastAction("移至底部"),
    },
    {
      id: "pin",
      label: "置顶",
      icon: "push-pin" as const,
      group: "pin",
      onSelect: () => setLastAction("置顶"),
    },
    {
      id: "archive",
      label: "归档",
      icon: "archive" as const,
      group: "lifecycle",
      onSelect: () => setLastAction("归档"),
    },
    {
      id: "delete",
      label: "删除",
      icon: "trash" as const,
      group: "danger",
      danger: true as const,
      confirm: {
        verb: "删除",
        target: "示例条目",
        consequence: "删除后无法恢复。",
        onConfirm: () => {
          setLastAction("删除");
        },
      },
    },
  ];
  return (
    <div className="flex flex-col gap-md">
      <Row label="标准操作 · 默认无组名，保留组间分隔线">
        <ActionMenu
          label="标准操作菜单"
          externalLabel="在新窗口打开"
          items={items}
        />
      </Row>
      <Row label="可选组名 · 相同条目、顺序和图标">
        <ActionMenu
          label="有组名的标准操作菜单"
          externalLabel="在新窗口打开"
          groupLabels={{
            access: "访问",
            modify: "修改",
            share: "复制与共享",
            order: "排序",
            pin: "固定",
            lifecycle: "生命周期",
            danger: "危险操作",
          }}
          items={items}
        />
      </Row>
      <p role="status" className="text-body-small text-muted-foreground">
        最近操作：{lastAction}
      </p>
    </div>
  );
}

function PeriodSelectionDemo() {
  const [period, setPeriod] = React.useState("month");
  return (
    <SegmentedControl
      appearance="joined"
      ariaLabel="周期"
      value={period}
      onChange={setPeriod}
      items={[
        { value: "day", label: "日" },
        { value: "week", label: "周" },
        { value: "month", label: "月" },
        { value: "quarter", label: "季" },
        { value: "year", label: "年" },
      ]}
    />
  );
}
function WorkspaceDeletionDemo() {
  return (
    <DestructiveButton
      confirm={{
        verb: "删除",
        target: "工作空间 demo-workspace",
        titleTemplate: "{verb}{target}？",
        consequence: "工作空间及其全部成员授权将立即失效，且不可恢复。",
        confirmation: {
          value: "demo-workspace",
          label: "输入工作空间 code 以确认",
          description: "请输入 demo-workspace，区分大小写。",
        },
        cancelLabel: "取消",
        blockedHint: "请准确输入工作空间 code",
        onConfirm: () => undefined,
      }}
    >
      删除工作空间
    </DestructiveButton>
  );
}

function InputSuggestionDemo({
  kind,
}: {
  kind: "input" | "group" | "textarea";
}) {
  const [value, setValue] = React.useState("");
  const [submitted, setSubmitted] = React.useState<string | null>(null);
  const suggestion =
    kind === "group"
      ? "1280.00"
      : kind === "textarea"
        ? "本工作空间用于团队协作与资料管理。"
        : "如影工作空间";
  const field = useInputSuggestion({
    value,
    onValueChange: setValue,
    suggestion,
  });
  const id = `suggestion-${kind}`;
  return (
    <form
      data-slot="input-suggestion-demo"
      data-kind={kind}
      className="flex w-full min-w-0 flex-col gap-xs"
      onSubmit={(event) => {
        event.preventDefault();
        const data = new FormData(event.currentTarget);
        setSubmitted(String(data.get("suggested") ?? ""));
      }}
    >
      <Label htmlFor={id}>
        待接纳建议 ·{" "}
        {kind === "textarea"
          ? "多行"
          : kind === "group"
            ? "金额输入组"
            : "单行"}
      </Label>
      <InputGroup>
        {kind === "textarea" ? (
          <InputGroupTextarea
            id={id}
            name="suggested"
            {...field.inputProps}
            aria-describedby={`${id}-hint`}
          />
        ) : kind === "group" ? (
          <InputGroupInput
            id={id}
            name="suggested"
            type="number"
            inputMode="decimal"
            stepLabels={{ increase: "增加金额", decrease: "减少金额" }}
            {...field.inputProps}
            aria-describedby={`${id}-hint`}
          />
        ) : (
          <Input
            id={id}
            name="suggested"
            {...field.inputProps}
            aria-describedby={`${id}-hint`}
            className="min-w-0 flex-1 border-0 shadow-none focus-visible:ring-0"
          />
        )}
        <InputGroupAddon
          align={kind === "textarea" ? "block-end" : "inline-end"}
        >
          <InputGroupButton
            type="button"
            disabled={!field.canAccept}
            aria-label="接纳建议"
            onClick={field.acceptSuggestion}
          >
            <Icon name="arrow-right" size="sm" />
          </InputGroupButton>
        </InputGroupAddon>
      </InputGroup>
      <p id={`${id}-hint`} className="text-body-small text-muted-foreground">
        {value
          ? "已填入，可修改或直接提交。"
          : "建议尚未写入；按 → 或点击箭头接纳，也可直接输入。"}
      </p>
      <div className="flex items-center gap-sm">
        <Button type="submit" variant="outline">
          验证提交值
        </Button>
        <output className="text-body-small" aria-live="polite">
          {submitted === null
            ? "尚未提交"
            : submitted === ""
              ? "提交值为空，建议未自动提交"
              : `提交值：${submitted}`}
        </output>
      </div>
    </form>
  );
}
