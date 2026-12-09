/**
 * Button.tsx - 按钮（shadcn 惯例 + cva）。
 * @package @vxture/design-ui
 * @layer Presentation
 * @category Components - Common
 *
 * 结构承 shadcn 官方 Button，取值全部绑 DS 的 T2 语义层。本组件是其余 Base UI
 * 组件 cva 化的样板。
 *
 * 两条纪律：
 * 1. **不建 T3。** 治理门槛规定 Button 直接绑 T2，故不引用任何 --button-* 组件层
 *    token（既有 --vx-button-height / --vx-button-radius 属伪 T3，不消费）。
 * 2. **尺度走 T2 语义名。** 颜色用 bg-primary / text-primary-foreground，尺寸用
 *    h-control-lg / px-md / gap-xs / size-icon-sm——都是 T2 注册出的真工具类。
 *    高度是稳定尺寸轴，留白跟随密度；裸数值会绕过两者，故不用。任意值语法一律禁止。
 *
 * 原先由 Tailwind 工具类与 .vx-btn 两套机制同时驱动的实现已被本文件取代：
 * 遗留样式层退役后 .vx-btn 无定义，两套并行的前提消失。
 */

import * as React from "react";
import { Button as ButtonPrimitive } from "@base-ui/react/button";
import type { DSBaseProps } from "../../../../utils/base-ui";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "../../../../utils/cn";
import {
  controlContent,
  expandable,
  iconInset,
  inlineIconBase,
  interactive,
  invalid,
  pressable,
  radiusClamp,
} from "../../../../styles/recipes";
import type { ButtonVariant, ButtonSize } from "./Button.types";

const buttonVariants = cva(
  cn(
    "inline-flex shrink-0 items-center justify-center whitespace-nowrap select-none",
    // 尺度一律走 T2 语义名产出的工具类，不用裸数值：gap-xs 跟随密度，
    // h-control-md 保持稳定尺寸。任意值语法（gap-(--gap-xs)）仍然禁止。
    "gap-xs border border-transparent bg-clip-padding",
    interactive,
    pressable,
    invalid,
    inlineIconBase,
    iconInset,
  ),
  {
    variants: {
      variant: {
        default:
          "bg-primary text-primary-foreground hover:bg-primary-hover active:bg-primary-active",
        // 危险动作用淡底不用实心：一屏里若有多个删除入口，实心红会把视觉重量
        // 全吸过去。真正的拦截交给二次确认，不靠按钮颜色吓人。
        // 用实色 muted 阶而非上游的 `/10` alpha——alpha 叠在未知底色上结果不定，
        // 且不自适应暗色（上游为此要补写一行 dark:）。
        destructive: cn(
          "bg-destructive-muted text-destructive-muted-foreground",
          "hover:bg-destructive-muted-hover active:bg-destructive-muted-active",
          "focus-visible:border-destructive/40 focus-visible:ring-destructive/20",
        ),
        // 实心红只留给"落锤"的那一下：确认对话框里的提交。
        // 判据是数量——入口按钮一屏可能有十个，淡底避免它们抢走全部注意力；
        // 而确认按钮一屏只有一个，且按下去不可撤销，弱化它是在帮倒忙。
        "destructive-strong": cn(
          "bg-destructive text-destructive-foreground",
          "hover:bg-destructive-hover active:bg-destructive-active",
          "focus-visible:border-destructive/40 focus-visible:ring-destructive/20",
        ),
        outline: cn(
          // 边取 control-border 而非 border：outline 按钮总是与输入框、
          // 下拉排在同一行，结构线（border）比交互控件边淡一档。
          "border-stroke-outline bg-background text-foreground",
          "hover:border-stroke-emphasis hover:bg-accent hover:text-foreground",
          expandable,
        ),
        secondary: cn(
          "bg-primary-muted text-primary-muted-foreground hover:bg-primary-muted-hover",
          expandable,
        ),
        ghost: cn("text-foreground hover:bg-accent", expandable),
        link: "text-link underline-offset-4 hover:underline hover:text-link-hover",
      },
      /* 档名 = token 名，一一对应，没有第二套记法：
       *   xs 24 · sm 28 · md 32 · lg 40 · xl 48   （= --space-control-*）
       * `md` 是默认档，与外壳（header / 面板 / 侧栏）同高。
       *
       * 这套对应是 2026-08-04 补的。此前档名与 token 名整体错位一格
       * （`sm` 指的是 control-md、`default` 也是 control-md、`lg` 是
       * control-xl），于是同一个高度有两个名字、而相邻 control 档根本叫不出来。
       * 错位本身不产生视觉问题，产生的是
       * "读代码算不出高度"——每次都要回来查表。
       *
       * 横向内距跟着档位走（px-xs / px-sm / px-md / px-lg），不再由调用方
       * 选档时顺带决定：改名前 `size="sm"` 是 px-sm、不传 size 是 px-md，
       * 两者高度同为 32 却胖瘦不同，排在一行里能看出参差。这跟当初 32/36
       * 并存是同一类毛病，一并收掉。 */
      size: {
        // 小档另行封顶圆角：`rounded-md` 在基数调大后会让 24–32px 的按钮发胖。
        xs: cn("h-control-xs px-xs", controlContent.xs, radiusClamp),
        sm: cn("h-control-sm px-sm", controlContent.sm, radiusClamp),
        default: cn("h-control-md px-sm", controlContent.default, radiusClamp),
        md: cn("h-control-md px-sm", controlContent.md, radiusClamp),
        lg: cn("h-control-lg px-md", controlContent.lg),
        xl: cn("h-control-xl px-lg", controlContent.xl),
        action: cn("h-control-xl rounded-action px-lg", controlContent.xl),
        "icon-xs": cn("size-control-xs p-0", controlContent.xs, radiusClamp),
        "icon-sm": cn("size-control-sm p-0", controlContent.sm, radiusClamp),
        "icon-default": cn(
          "size-control-md p-0",
          controlContent.default,
          radiusClamp,
        ),
        "icon-md": cn("size-control-md p-0", controlContent.md, radiusClamp),
        "icon-lg": cn("size-control-lg p-0", controlContent.lg),
        "icon-xl": cn("size-control-xl p-0", controlContent.xl),
      },
    },
    compoundVariants: [
      {
        size: [
          "xs",
          "sm",
          "default",
          "md",
          "lg",
          "xl",
          "icon-xs",
          "icon-sm",
          "icon-default",
          "icon-md",
          "icon-lg",
          "icon-xl",
        ],
        className: "rounded-md",
      },
    ],
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

/**
 * cva 的变体键必须与公开的 ButtonVariant / ButtonSize 联合类型一致。
 * 两处各写一份必然漂移，且漂移是静默的——多出的键照样产出样式，
 * 消费方却在类型上拿不到。此处编译期对账。
 */
type Equal<A, B> =
  (<T>() => T extends A ? 1 : 2) extends <T>() => T extends B ? 1 : 2
    ? true
    : false;
type Expect<T extends true> = T;

export type _VariantKeysMatch = Expect<
  Equal<
    NonNullable<VariantProps<typeof buttonVariants>["variant"]>,
    ButtonVariant
  >
>;
export type _SizeKeysMatch = Expect<
  Equal<NonNullable<VariantProps<typeof buttonVariants>["size"]>, ButtonSize>
>;

interface ButtonBase extends DSBaseProps<ButtonPrimitive.Props> {
  readonly size?: ButtonSize;
}

/**
 * 非危险入口档，含 **`destructive-strong`**。
 *
 * 落锤档不要求确认：按 03 §3 它就是确认对话框里的那个提交按钮，要求落锤自己再
 * 确认一次是循环。
 */
interface ButtonPlain extends ButtonBase {
  readonly variant?: Exclude<ButtonVariant, "destructive">;
  readonly confirmExempt?: never;
}

/**
 * 危险入口档：**必须写明这个红按钮为什么不设防**。
 *
 * 本件只承担这条**类型义务**，不弹确认框——`Button` 是 base 原语，而且在
 * server-safe 子集里（`MetricCard` 引它）。让它引 `ConfirmDestructive` 会把
 * Base UI AlertDialog 的 `createContext` 拖进 `/server` 入口，在 react-server 下
 * 直接崩（2026-08-25 由 check-server-entry-safety 实测抓到）。**一个能弹模态的
 * base 原语就不是 base 原语。**
 *
 * 要带确认的红按钮用 `DestructiveButton`（composite 层，它内部就是
 * 「Button + ConfirmDestructive」）——与 `Dialog → DialogForm`、
 * `AlertDialog → ConfirmDestructive` 同一步棋：原语只管形状，契约由组合件承担。
 *
 * 什么时候该直接写豁免：按钮打开的是多步流程或另一个表单，确认在下一屏；
 * 或动作本身可撤销。「用户嫌麻烦」不是理由——那说明这个按钮不该用 destructive 档。
 */
interface ButtonExempt extends ButtonBase {
  readonly variant: "destructive";
  readonly confirmExempt: string;
}

export type ButtonProps = ButtonPlain | ButtonExempt;

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  {
    className,
    variant,
    size,
    render,
    type,
    confirmExempt: _confirmExempt,
    ...props
  },
  ref,
) {
  /* `confirmExempt` 不进 DOM:它是写给人读、给 grep 用的理由,落到元素上会变成
     一个 React 不认识的属性并报警告。全部作用在类型层——强迫写下「这个红按钮
     为什么不设防」,并让这句话可清点。 */

  return (
    <ButtonPrimitive
      ref={ref}
      data-slot="button"
      data-variant={variant ?? "default"}
      data-size={size ?? "default"}
      type={type ?? "button"}
      render={render}
      role={
        props.role ??
        (React.isValidElement(render) && render.type === "a"
          ? "link"
          : undefined)
      }
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    />
  );
});

export { Button, buttonVariants };
