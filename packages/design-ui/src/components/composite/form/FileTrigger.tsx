"use client";

/**
 * File selection recipe: a DS Button activates the browser file input.
 * @package @vxture/design-ui
 * @layer Presentation
 * @category Components - Pattern
 * No upload, transport, credentials or business validation belongs here.
 * The button is the only tab stop; input.click() runs within user activation.
 * Clear the input before notifying so retries can select the same file.
 */

import * as React from "react";
import { cn } from "../../../utils/cn";
import { Button } from "../../base/form/Button";
import type {
  ButtonSize,
  ButtonVariant,
} from "../../base/form/Button/Button.types";

/**
 * **刻意不继承 `ButtonProps`。**
 *
 * `ButtonProps` 是判别联合（`ButtonPlain | ButtonExempt`），承载"染红就必须带确认"
 * 那条契约。对它做普通 `Omit` 会先把两支并成一个"什么都可选"的对象再删键，
 * `variant` 与 `confirmExempt` 的绑定当场丢失——`ActionButton` 踩过这个坑，那边
 * 换成了 `DistributiveOmit`。
 *
 * 而选文件**永远不是破坏性动作**：与其小心翼翼地把那个联合透传过来，不如只收本件
 * 真正要的三项。少一个绕开契约的口子。
 */
/**
 * 选文件用得上的那几档外观。
 *
 * **刻意排除 `destructive` 与 `destructive-strong`**：选一个文件永远不是破坏性
 * 动作，而那两档在 `ButtonProps` 的判别联合里要求同时给出确认或豁免理由。
 * 从类型上排掉，本件就不可能成为绕开那条契约的入口。
 */
export type FileTriggerVariant = Exclude<
  ButtonVariant,
  "destructive" | "destructive-strong"
>;

export interface FileTriggerProps {
  readonly variant?: FileTriggerVariant;
  readonly size?: ButtonSize;
  readonly disabled?: boolean;
  readonly className?: string;
  readonly title?: string;
  /** 接受的 MIME / 扩展名，直接落到原生 `accept`。 */
  readonly accept?: string;
  /** 允许多选。回调随之拿到多个文件。 */
  readonly multiple?: boolean;
  /** 选中之后。未选（点了取消）不会触发。 */
  readonly onSelect: (files: readonly File[]) => void;
  /** 按钮上的文字。 */
  readonly children: React.ReactNode;
}

function FileTrigger({
  accept,
  multiple,
  onSelect,
  disabled,
  children,
  className,
  title,
  variant,
  size,
}: FileTriggerProps) {
  const inputRef = React.useRef<HTMLInputElement>(null);

  return (
    <>
      <input
        ref={inputRef}
        type="file"
        hidden
        tabIndex={-1}
        {...(accept !== undefined ? { accept } : {})}
        {...(multiple ? { multiple: true } : {})}
        {...(disabled ? { disabled: true } : {})}
        onChange={(event) => {
          const picked = Array.from(event.target.files ?? []);
          /* 先清空再回调：回调里可能同步抛，清空要在那之前发生，否则"再选同一个
             文件"就永远不触发了。 */
          event.target.value = "";
          if (picked.length > 0) onSelect(picked);
        }}
      />
      {/* 三项都给定值而不是条件展开：仓里开着 `exactOptionalPropertyTypes`，
          条件展开出来的「可选且可能是 undefined」与目标的「可选但一旦给出就必须
          有值」对不上。给默认值同时也让本件的外观有个确定起点。 */}
      <Button
        variant={variant ?? "outline"}
        size={size ?? "default"}
        disabled={disabled ?? false}
        className={cn(disabled ? undefined : "cursor-pointer", className)}
        title={title}
        type="button"
        onClick={() => inputRef.current?.click()}
      >
        {children}
      </Button>
    </>
  );
}

export { FileTrigger };
