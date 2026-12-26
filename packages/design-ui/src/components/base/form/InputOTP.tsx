"use client";
/**
 * One OTP recipe: separate square slots, two balanced groups and a hyphen.
 * Input/group/slot primitives retain input-otp behavior; products set length/data.
 * @package @vxture/design-ui
 * @layer Presentation
 * @category Components - Form
 */
import * as React from "react";
import { OTPInput, OTPInputContext } from "input-otp";
import { cn } from "../../../utils/cn";
import { invalid } from "../../../styles/recipes";
const InputOTPLookContext = React.createContext({ fill: true });
type NativeOTPProps = React.ComponentProps<typeof OTPInput>;
type DistributiveOmit<T, K extends PropertyKey> = T extends unknown
  ? Omit<T, K>
  : never;
export type InputOTPProps = DistributiveOmit<
  NativeOTPProps,
  "size" | "children" | "render"
> & {
  readonly children?: React.ReactNode;
  readonly fill?: boolean;
};
export function InputOTP({
  className,
  containerClassName,
  fill = true,
  children,
  ...props
}: InputOTPProps) {
  const split = Math.ceil(props.maxLength / 2);
  return (
    <InputOTPLookContext.Provider value={{ fill }}>
      <OTPInput
        data-slot="input-otp"
        data-size="lg"
        data-variant="separate"
        data-fill={fill}
        containerClassName={cn(
          "flex min-w-0 items-center gap-xs has-[:disabled]:opacity-disabled",
          fill && "w-max max-w-full",
          containerClassName,
        )}
        className={cn("disabled:cursor-not-allowed", className)}
        {...props}
      >
        {children ?? (
          <>
            <InputOTPGroup>
              {Array.from({ length: split }, (_, index) => (
                <InputOTPSlot key={index} index={index} />
              ))}
            </InputOTPGroup>
            <InputOTPSeparator />
            <InputOTPGroup>
              {Array.from({ length: props.maxLength - split }, (_, index) => (
                <InputOTPSlot key={index + split} index={index + split} />
              ))}
            </InputOTPGroup>
          </>
        )}
      </OTPInput>
    </InputOTPLookContext.Provider>
  );
}
export function InputOTPGroup({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  const { fill } = React.useContext(InputOTPLookContext);
  return (
    <div
      data-slot="input-otp-group"
      data-size="lg"
      data-variant="separate"
      className={cn(
        "flex min-w-0 items-center gap-xs",
        fill && "shrink",
        className,
      )}
      {...props}
    />
  );
}
export interface InputOTPSlotProps extends React.HTMLAttributes<HTMLDivElement> {
  readonly index: number;
}

export function InputOTPSlot({
  index,
  className,
  ...props
}: InputOTPSlotProps) {
  const inputOTPContext = React.useContext(OTPInputContext);
  /*
   * `?.` 要一路点到底。
   *
   * 上游的 `OTPInputContext` 默认值是 `createContext({})`——一个**真值空对象**。
   * 于是 `inputOTPContext?.slots[index]` 里的 `?.` 永远不会短路，而 `.slots` 必然
   * 是 undefined，脱离 `<InputOTP>` 单独渲染一个格子当场抛
   * `Cannot read properties of undefined`。
   *
   * 那个 `?.` 写下来是想兜住「没有上下文」这一种情况的，但它兜住的是
   * context 为空，而这个 context 从来不为空。**看起来在防什么，实际没防住**——
   * 与本仓查过的 6 处死正则同一类（2026-08-26 由用例查到）。
   */
  const slot = inputOTPContext?.slots?.[index];
  const { fill } = React.useContext(InputOTPLookContext);

  return (
    <div
      data-slot="input-otp-slot"
      data-size="lg"
      data-variant="separate"
      data-active={slot?.isActive}
      className={cn(
        "relative flex items-center justify-center",
        "border-stroke-outline text-foreground",
        "outline-none transition-all duration-fast ease-standard",
        "h-control-2xl w-control-2xl text-display-sm tabular-nums border rounded-sm",
        fill &&
          "aspect-square h-auto w-[var(--vx-otp-slot-width,var(--spacing-control-2xl))] min-w-0",
        "data-[active=true]:z-10 data-[active=true]:border-ring",
        "data-[active=true]:ring-3 data-[active=true]:ring-ring/50",
        invalid,
        className,
      )}
      {...props}
      // Slot-relative typography needs an inline-size query container.
      style={{ ...props.style, containerType: "inline-size" }}
    >
      <span
        className="flex size-full items-center justify-center"
        style={{
          fontSize: "min(var(--text-display-sm), 70cqw)",
          lineHeight: 1,
        }}
      >
        {slot?.char}
        {slot?.hasFakeCaret ? (
          <span
            aria-hidden
            className="pointer-events-none absolute inset-0 flex items-center justify-center"
          >
            <span
              data-slot="input-otp-caret"
              className="h-lh w-0.5 animate-pulse bg-foreground motion-reduce:animate-none"
            />
          </span>
        ) : null}
      </span>
    </div>
  );
}

export function InputOTPSeparator({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      role="separator"
      data-slot="input-otp-separator"
      className={cn(
        "w-icon-md shrink-0 text-center text-heading-default text-muted-foreground",
        className,
      )}
      {...props}
    >
      -
    </div>
  );
}
