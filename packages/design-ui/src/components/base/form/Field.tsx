/**
 * Field.tsx - 表单行标准件（shadcn 惯例，取其核心子集）。
 * @package @vxture/design-ui
 * @layer Presentation
 * @category Components - Form
 *
 * 一行表单的四件套一次定齐：Label + 控件 + Description + Error 的间距、字级、
 * 颜色不再各表单各写。这是 DialogForm / FormPageTemplate 底下缺的那一层。
 *
 * 刻意不引 react-hook-form（上游 Form 组件的路线）：UI 层零表单框架绑定，
 * Field 只出 markup 与视觉，校验框架产品侧自选——错误信息经 `<FieldError>`
 * 或控件的 `aria-invalid` 进来，两条路都走标准无障碍属性。
 *
 * 上游的 FieldSet / FieldLegend / responsive orientation 未收：产品尚无实据，
 * 等出现再补（收录看实据不看设想）。
 */

import * as React from "react";
import { cn } from "../../../utils/cn";
import { Icon } from "../../../icons";
import { textRoles, interactive } from "../../../styles/recipes";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "../overlay/Tooltip";
import { Label } from "./Label";

/** 方向档的**运行时数组**，类型由它推导。 */
export const FIELD_ORIENTATIONS = [
  "vertical",
  "horizontal",
  "labeled",
] as const;

export type FieldOrientation = (typeof FIELD_ORIENTATIONS)[number];

/** `labeled` 的标签轨道宽三档（token `--spacing-field-label-*`）。 */
export const FIELD_LABEL_WIDTHS = ["sm", "md", "lg"] as const;

export type FieldLabelWidth = (typeof FIELD_LABEL_WIDTHS)[number];

const LABEL_WIDTH_CLASS: Record<FieldLabelWidth, string> = {
  sm: "sm:grid-cols-[var(--spacing-field-label-sm)_minmax(0,1fr)]",
  md: "sm:grid-cols-[var(--spacing-field-label-md)_minmax(0,1fr)]",
  lg: "sm:grid-cols-[var(--spacing-field-label-lg)_minmax(0,1fr)]",
};

const FieldDisplayContext = React.createContext(false);
const FieldOrientationContext =
  React.createContext<FieldOrientation>("vertical");

const ORIENTATION_CLASS: Record<FieldOrientation, string> = {
  /** 默认：标签在上。 */
  vertical: "flex flex-col gap-xs",
  /** 开关行、复选行：控件与标签同行。**控件必须是窄的**（Switch / Checkbox）——
      `w-full` 的输入框会把中文标签在 flex 里压到 min-content，一字宽竖排。 */
  horizontal: "flex min-h-control-md flex-row items-center gap-sm",
  /**
   * 标签左、控件右的**网格**行：轨道宽由 token 定，不由内容定，所以标签不会塌。
   *
   * 与 `horizontal` 的区别只有一个但很要紧：flex 的项会按内容收缩，grid 的轨道不会。
   * 说明文字与错误信息落在第二列（跟控件对齐，不跟标签对齐）——一行说明缩进到
   * 标签下方会读成「这是标签的注解」，而它注解的是控件。
   */
  labeled: "grid grid-cols-1 items-center gap-x-md gap-y-xs sm:gap-y-2xs",
};

export interface FieldProps extends React.HTMLAttributes<HTMLDivElement> {
  readonly orientation?: FieldOrientation;
  /** 仅 `labeled` 有意义：标签轨道宽。默认 md（9rem）。 */
  readonly labelWidth?: FieldLabelWidth;
  /**
   * 在两列的 `FieldGroup` 里占满整行。给长文本、JSON、说明性长控件用——它们塞进半列
   * 只会换行换到读不下去。单列编组里无效果。
   */
  readonly span?: "full";
}

export function Field({
  orientation = "vertical",
  labelWidth = "md",
  span,
  className,
  children,
  ...props
}: FieldProps) {
  const display = React.useContext(FieldDisplayContext);
  return (
    <div
      role="group"
      data-slot="field"
      data-orientation={orientation}
      data-presentation={display ? "display" : "form"}
      className={cn(
        "w-full min-w-0",
        ORIENTATION_CLASS[orientation],
        display && orientation === "vertical" && "gap-2xs",
        display && orientation === "labeled" && "gap-x-xs",
        orientation === "labeled" && LABEL_WIDTH_CLASS[labelWidth],
        /* labeled：标签占第一列并右对齐到轨道末尾（控件左缘成一条竖线）；
           说明 / 错误跳过标签列，落在控件正下方。 */
        orientation === "labeled" &&
          "[&>[data-slot=field-label]]:col-start-1 sm:[&>[data-slot=field-label]]:justify-self-end",
        orientation === "labeled" &&
          !display &&
          "sm:[&>[data-slot=field-label]]:min-h-control-md sm:[&>[data-slot=field-label]]:self-start",
        orientation === "labeled" &&
          "sm:[&>[data-slot=field-description]]:col-start-2 sm:[&>[data-slot=field-error]]:col-start-2",
        // 失效态经 data-invalid 从 Field 下发：标签随控件一起变色，
        // 只红输入框会让用户找不到是哪一行错了。
        "data-[invalid=true]:[&_[data-slot=field-label]]:text-destructive-text",
        // 带帮助图标时标签文字在内层（外层 span 才是 field-label），颜色要落到文字上。
        "data-[invalid=true]:[&_[data-slot=field-label-text]]:text-destructive-text",
        span === "full" && "col-span-full",
        className,
      )}
      {...props}
    >
      <FieldOrientationContext.Provider value={orientation}>
        {children}
      </FieldOrientationContext.Provider>
    </div>
  );
}

export interface FieldGroupProps extends React.HTMLAttributes<HTMLDivElement> {
  /**
   * 一行几个字段。默认 1。
   *
   * `2` 是注册 / 编辑类表单的常态（owner 2026-09-15：「一行两条，保持足够的 gap」），
   * 只在 `DialogForm` 的 `lg` / `xl` 挡里用——`sm` 面板半列放不下一个输入框。
   * `3` 给详情页的只读展示与字段短的表单（owner 2026-09-25），需要页面级宽度，
   * 放进面板里一列只剩一百多像素。
   * 行距与列距同为 `lg`：两列之间比一列之内的行距更窄，眼睛会把左右两个字段读成一个。
   * 需要占满整行的字段给 `<Field span="full">`。
   */
  readonly columns?: 1 | 2 | 3;
  /** Readonly facts use compact label/value rhythm; editable fields retain control spacing. */
  readonly presentation?: "form" | "display";
}

const GROUP_COLUMNS_CLASS: Record<
  NonNullable<FieldGroupProps["columns"]>,
  string
> = {
  1: "flex w-full flex-col gap-lg",
  2: "grid w-full grid-cols-1 sm:grid-cols-2 gap-x-lg gap-y-lg",
  3: "grid w-full grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-lg gap-y-lg",
};

/** 多行表单的编组：行距一次定齐（表单密度只在这里调，不散落在行间）。 */
export function FieldGroup({
  columns = 1,
  presentation = "form",
  className,
  ...props
}: FieldGroupProps) {
  return (
    <FieldDisplayContext.Provider value={presentation === "display"}>
      <div
        data-slot="field-group"
        data-columns={columns}
        className={cn(
          GROUP_COLUMNS_CLASS[columns],
          presentation === "display" && "gap-y-md",
          className,
        )}
        {...props}
      />
    </FieldDisplayContext.Provider>
  );
}

export interface FieldLabelProps extends React.ComponentProps<typeof Label> {
  /**
   * 必填：标签后一个星号，读屏念 `requiredLabel`。
   *
   * 此前各表单把「（必填）」写进标签文字里——有的写有的不写，而且看不出哪些是选填
   * （owner 2026-09-15：「同时体现必填项」）。只标必填、不标选填：必填是少数时标出少数。
   */
  readonly required?: boolean;
  /** 星号的读屏文案。默认 `Required`。 */
  readonly requiredLabel?: string;
  /**
   * 字段说明，收进标签后的帮助图标，悬停或聚焦时出现。
   *
   * 常驻在控件下方的 `FieldDescription` 会把一张表单拉高一倍，于是对话框常态就要滚
   * （owner 2026-09-15：「把提示信息收进帮助 icon」）。**会随输入变化的提示**（剩余
   * 字数、校验结果）不属于这里，仍用 `FieldDescription` / `FieldError`。
   */
  readonly hint?: React.ReactNode;
  /** 帮助图标的可访问名。默认 `More information`。 */
  readonly hintLabel?: string;
}

export function FieldLabel({
  className,
  required = false,
  requiredLabel = "Required",
  hint,
  hintLabel = "More information",
  children,
  ...props
}: FieldLabelProps) {
  const orientation = React.useContext(FieldOrientationContext);
  const needsSeparator =
    orientation === "labeled" &&
    !(typeof children === "string" && /[:\uFF1A]\s*$/.test(children));

  const text = (
    <Label
      data-slot={hint ? "field-label-text" : "field-label"}
      className={cn("w-fit", textRoles.label, className)}
      {...props}
    >
      {needsSeparator ? (
        <span>
          {children}
          <span
            aria-hidden="true"
            data-slot="field-label-separator"
            className="hidden sm:inline"
          >
            :
          </span>
        </span>
      ) : (
        children
      )}
      {required ? (
        <>
          <span aria-hidden="true" className="text-destructive-text">
            *
          </span>
          <span className="sr-only">{requiredLabel}</span>
        </>
      ) : null}
    </Label>
  );

  if (!hint) return text;

  /* 帮助钮不能放进 <label> 里：点它会把焦点交给控件，而读屏会把钮的名字念进标签。
     所以外层 span 接过 `field-label` 这个槽（labeled 方向的网格定位认的是它）。
     自带 TooltipProvider：不是每个消费方都在根上挂了一个，缺了它 Tooltip 直接抛。 */
  return (
    <span
      data-slot="field-label"
      className={cn("flex w-fit items-center gap-2xs", "text-body-default")}
    >
      {text}
      <TooltipProvider delay={200}>
        <Tooltip>
          <TooltipTrigger
            render={
              <button
                type="button"
                aria-label={hintLabel}
                data-slot="field-hint"
                className={cn(
                  interactive,
                  "inline-flex size-[1lh] shrink-0 items-center justify-center rounded-full text-muted-foreground transition-colors hover:text-foreground",
                )}
              >
                <Icon name="help" size="sm" aria-hidden="true" />
              </button>
            }
          />
          <TooltipContent>{hint}</TooltipContent>
        </Tooltip>
      </TooltipProvider>
    </span>
  );
}

export interface FieldValueProps extends React.HTMLAttributes<HTMLDivElement> {
  /** 值为空（undefined / null / false / 空串）时显示的占位。默认 `—`。 */
  readonly empty?: React.ReactNode;
  /**
   * 单行截断。默认 false：长文本换行，完整读得到——展示态的首要任务是把值给全。
   * 表格化的密排详情里要求每行等高时再开。
   */
  readonly truncate?: boolean;
}

/**
 * 只读的值：`Field` 里控件那一格的**展示版**（owner 2026-09-25：「既是输入，
 * 也是展示」）。
 *
 * 同一套 `Field` / `FieldLabel` / `FieldGroup` 既搭表单也搭详情，只是控件换成
 * 本件——标签位置、列宽、行距、一行几条全部沿用，编辑态与查看态是同一张版面，
 * 切换时不跳；一张表单里部分字段只读也能与输入行对齐。
 *
 * 高度与输入框同档（`min-h-control-md`），文字垂直居中、字号跟 `Input` 一致——
 * 混排时两种行的文字落在同一条基线上。不画边框、不留内距：它不是一个可点的框，
 * 文字左缘与输入框左缘同列（labeled 方向「控件左缘成一条竖线」）。
 */
export function FieldValue({
  className,
  children,
  empty = "—",
  truncate = false,
  ...props
}: FieldValueProps) {
  const display = React.useContext(FieldDisplayContext);
  const isEmpty =
    children === undefined ||
    children === null ||
    children === false ||
    children === "";
  return (
    <div
      data-slot="field-value"
      data-empty={isEmpty || undefined}
      className={cn(
        "flex min-w-0 items-center",
        !display && "min-h-control-md",
        "text-body",
        isEmpty ? "text-muted-foreground" : "text-foreground",
        className,
      )}
      {...props}
    >
      <span className={cn("min-w-0", truncate ? "truncate" : "break-words")}>
        {isEmpty ? empty : children}
      </span>
    </div>
  );
}

export function FieldDescription({
  className,
  ...props
}: React.HTMLAttributes<HTMLParagraphElement>) {
  return (
    <p
      data-slot="field-description"
      className={cn(textRoles.description, className)}
      {...props}
    />
  );
}

/**
 * 错误信息。有内容才渲染；`role="alert"` 让读屏在错误出现的当下播报，
 * 而不是等用户巡航到这一行。
 */
export function FieldError({
  className,
  children,
  ...props
}: React.HTMLAttributes<HTMLParagraphElement>) {
  if (children === undefined || children === null || children === false) {
    return null;
  }
  return (
    <p
      role="alert"
      data-slot="field-error"
      className={cn("text-body-small text-destructive-text", className)}
      {...props}
    >
      {children}
    </p>
  );
}
