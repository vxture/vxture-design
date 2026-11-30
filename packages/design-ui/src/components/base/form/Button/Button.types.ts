/**
 * Button variant / size — defined alongside the Button component.
 * @package @vxture/design-ui
 *
 * 两族都是**运行时数组**，类型由它推导。预览面、图案件要遍历全部挡位时引这里，
 * 不再各自手抄一份——手抄的清单加了挡位不会跟着加，且不报错。
 */

export const BUTTON_VARIANTS = [
  "default",
  "secondary",
  "outline",
  "ghost",
  /** 入口用：行内删除、菜单危险项。淡底，见 design-system/docs/03-patterns-guide.md §3 危险两档。 */
  "destructive",
  /** 落锤用：确认对话框的提交。实心。 */
  "destructive-strong",
  "link",
] as const;

export type ButtonVariant = (typeof BUTTON_VARIANTS)[number];

/**
 * 公开default映射内部control-md，其余档名沿用对应control令牌：
 * **xs 24 · sm 28 · default 32 · lg 40 · xl 48**。默认档是 `default`，md为兼容入口。
 * 五个 icon 档是同高的正方形，用于只有图标没有文字的按钮。
 *
 * 想知道一个按钮多高，读档名即可，不用回来查表——这正是 2026-08-04 那次
 * 对齐要解决的事（此前 `sm` 指 control-md、`lg` 指 control-xl，整体错位
 * 一格，而 control-sm/control-lg 叫不出名字）。理由见 Button.tsx 的尺寸表。
 */
export const BUTTON_SIZES = [
  "xs",
  "sm",
  "default",
  "lg",
  "xl",
  "icon-xs",
  "icon-sm",
  "icon-default",
  "icon-lg",
  "icon-xl",
] as const;

/** Legacy aliases remain accepted but are excluded from new-code enumeration. */
export type ButtonSize =
  (typeof BUTTON_SIZES)[number] | "md" | "icon-md" | "action";
