/**
 * InputGroup.tsx - 输入组：前后缀与输入框拼成一个框身（shadcn 惯例）。
 * @package @vxture/design-ui
 * @layer Presentation
 * @category Components - Form
 *
 * 框身样式从 Input 平移到容器上：描边、圆角、焦点环全在容器，内部输入框
 * 退成无框——**焦点环必须包住整组**，只亮输入框那一段会把前后缀衬得像另一个控件。
 * 焦点与失效态经 `has-[...]` 从内部控件上浮到容器，无 JS 状态。
 *
 * 与 ButtonGroup 的分工：InputGroup 是**一个**输入控件带附属物；
 * ButtonGroup 是**多个**动作并排。
 */

import * as React from "react";
import { Icon } from "../../../icons";
import { Button, type ButtonProps } from "./Button";
import { Textarea } from "./Textarea";
import {
  controlContent,
  controlHeight,
  controlPadding,
  controlMobileValue,
  interactive,
  controlValue,
  type ControlSize,
} from "../../../styles/recipes";
import { cn } from "../../../utils/cn";

/** 附属区位置档的**运行时数组**，类型由它推导。 */
export const INPUT_GROUP_ALIGNS = [
  "inline-start",
  "inline-end",
  "block-start",
  "block-end",
] as const;

export type InputGroupAlign = (typeof INPUT_GROUP_ALIGNS)[number];

const InputGroupSizeContext = React.createContext<ControlSize>("default");
const InputGroupAppearanceContext = React.createContext<"default" | "composer">(
  "default",
);

export function InputGroup({
  className,
  size = "default",
  appearance = "default",
  ...props
}: React.ComponentPropsWithRef<"div"> & {
  readonly size?: ControlSize;
  readonly appearance?: "default" | "composer";
}) {
  return (
    <InputGroupSizeContext.Provider value={size}>
      <InputGroupAppearanceContext.Provider value={appearance}>
        <div
          role="group"
          data-slot="input-group"
          data-size={size}
          data-appearance={appearance}
          className={cn(
            "relative flex w-full min-w-0 items-center has-[[data-align=block-start]]:h-auto has-[[data-align=block-start]]:flex-wrap has-[[data-align=block-end]]:h-auto has-[[data-align=block-end]]:flex-wrap",
            controlHeight[size],
            controlValue[size],
            "rounded-md border border-control-border hover:not-disabled:not-focus-within:not-aria-invalid:border-stroke-emphasis bg-transparent shadow-raised dark:bg-input/30",
            "transition-all duration-fast ease-standard",
            // interactive / invalid 配方挂在 :focus-visible / aria-invalid 本体上，
            // 组的框身在容器：用 has-[] 把内部控件的状态上浮成同一套视觉。
            "has-[input:focus-visible]:border-ring has-[input:focus-visible]:ring-3",
            "has-[input:focus-visible]:ring-ring/50",
            "has-[textarea:focus-visible]:border-ring has-[textarea:focus-visible]:ring-3 has-[textarea:focus-visible]:ring-ring/50",
            "has-[input[aria-invalid=true]]:border-destructive",
            "has-[input[aria-invalid=true]]:ring-3 has-[input[aria-invalid=true]]:ring-destructive/20",
            "dark:has-[input[aria-invalid=true]]:border-destructive/50",
            "has-[textarea[aria-invalid=true]]:border-destructive has-[textarea[aria-invalid=true]]:ring-3 has-[textarea[aria-invalid=true]]:ring-destructive/20 dark:has-[textarea[aria-invalid=true]]:border-destructive/50",
            "has-[[data-slot=input-group-input]:disabled]:pointer-events-none has-[[data-slot=input-group-input]:disabled]:opacity-disabled",
            className,
          )}
          {...props}
        />
      </InputGroupAppearanceContext.Provider>
    </InputGroupSizeContext.Provider>
  );
}

const ADDON_PADDING = {
  xs: { start: "pl-xs", end: "pr-xs" },
  sm: { start: "pl-sm", end: "pr-sm" },
  default: { start: "pl-sm", end: "pr-sm" },
  md: { start: "pl-sm", end: "pr-sm" },
  lg: { start: "pl-md", end: "pr-md" },
  xl: { start: "pl-lg", end: "pr-lg" },
} as const;

export interface InputGroupAddonProps extends React.HTMLAttributes<HTMLDivElement> {
  readonly align?: InputGroupAlign;
}

/** 前后缀区：图标、单位、内嵌小按钮。文字与图标统一取弱化色，不与输入内容抢重量。 */
export function InputGroupAddon({
  align = "inline-start",
  className,
  ...props
}: InputGroupAddonProps) {
  const size = React.useContext(InputGroupSizeContext);
  const composer = React.useContext(InputGroupAppearanceContext) === "composer";
  return (
    <div
      data-slot="input-group-addon"
      data-align={align}
      className={cn(
        "flex shrink-0 select-none items-center gap-2xs",
        controlContent[size],
        "text-body-small font-normal text-muted-foreground",
        "[&_svg]:pointer-events-none",
        align === "inline-start" && ADDON_PADDING[size].start,
        align === "inline-end" && ADDON_PADDING[size].end,
        align === "block-start" && "order-first w-full px-sm pt-xs",
        align === "block-end" &&
          (composer
            ? "order-last w-full px-sm py-xs"
            : "order-last w-full px-sm pb-xs"),
        className,
      )}
      {...props}
    />
  );
}

export interface InputGroupInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  /** Accessible names for the numeric step buttons. */
  readonly stepLabels?: {
    readonly increase: string;
    readonly decrease: string;
  };
}

function stepInput(input: HTMLInputElement, direction: 1 | -1) {
  if (input.readOnly || input.matches(":disabled")) return;
  input.focus();

  const previous = input.value;
  if (input.step === "any") {
    const min = Number.parseFloat(input.min);
    const max = Number.parseFloat(input.max);
    const value = Number.isNaN(input.valueAsNumber) ? 0 : input.valueAsNumber;
    input.valueAsNumber = Math.min(
      Number.isNaN(max) ? Infinity : max,
      Math.max(Number.isNaN(min) ? -Infinity : min, value + direction),
    );
  } else if (direction > 0) {
    input.stepUp();
  } else {
    input.stepDown();
  }

  // Native step methods do not fire input events.
  if (input.value !== previous) {
    input.dispatchEvent(new Event("input", { bubbles: true }));
  }
}

/** The group supplies the frame. Numeric buttons follow any inline suffix. */
export const InputGroupInput = React.forwardRef<
  HTMLInputElement,
  InputGroupInputProps
>(function InputGroupInput(
  { className, type, disabled, readOnly, stepLabels, ...props },
  ref,
) {
  const size = React.useContext(InputGroupSizeContext);
  const inputRef = React.useRef<HTMLInputElement>(null);
  React.useImperativeHandle(ref, () => inputRef.current!, []);
  const number = type === "number";

  return (
    <>
      <input
        ref={inputRef}
        type={type}
        disabled={disabled}
        readOnly={readOnly}
        data-slot="input-group-input"
        className={cn(
          "h-full w-full min-w-0 flex-1 bg-transparent outline-none",
          controlPadding[size],
          controlValue[size],
          controlMobileValue[size],
          "max-md:leading-tight font-normal text-foreground placeholder:text-muted-foreground",
          "disabled:cursor-not-allowed",
          number &&
            "[appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none",
          className,
        )}
        {...props}
      />
      {number && !readOnly ? (
        <div
          data-slot="input-group-stepper"
          className="order-1 me-2xs flex w-icon-lg shrink-0 flex-col self-stretch"
        >
          {([1, -1] as const).map((direction) => (
            <button
              key={direction}
              type="button"
              tabIndex={-1}
              disabled={disabled}
              aria-label={
                direction > 0
                  ? (stepLabels?.increase ?? "Increase value")
                  : (stepLabels?.decrease ?? "Decrease value")
              }
              className={cn(
                interactive,
                "flex min-h-0 flex-1 items-center justify-center text-muted-foreground hover:bg-accent hover:text-foreground",
              )}
              onMouseDown={(event) => event.preventDefault()}
              onClick={() => {
                if (inputRef.current) stepInput(inputRef.current, direction);
              }}
            >
              <Icon
                name={direction > 0 ? "chevron-up" : "chevron-down"}
                size="xs"
              />
            </button>
          ))}
        </div>
      ) : null}
    </>
  );
});

InputGroupInput.displayName = "InputGroupInput";

/** Official InputGroup action slot, using the single shared Button implementation. */
export const InputGroupButton: React.ForwardRefExoticComponent<
  React.PropsWithoutRef<ButtonProps> & React.RefAttributes<HTMLButtonElement>
> = React.forwardRef<HTMLButtonElement, ButtonProps>(function InputGroupButton(
  { className, ...props },
  ref,
) {
  return (
    <Button
      ref={ref}
      variant="ghost"
      size="xs"
      data-slot="input-group-button"
      {...props}
      className={cn("shrink-0", className)}
    />
  );
});
export function InputGroupText({
  className,
  ...props
}: React.HTMLAttributes<HTMLSpanElement>) {
  return (
    <span
      className={cn(
        "flex items-center gap-xs text-body-small text-muted-foreground",
        className,
      )}
      {...props}
    />
  );
}
export const InputGroupTextarea = React.forwardRef<
  HTMLTextAreaElement,
  React.ComponentPropsWithoutRef<typeof Textarea>
>(function InputGroupTextarea({ className, ...props }, ref) {
  return (
    <Textarea
      ref={ref}
      appearance="plain"
      data-slot="input-group-control"
      className={cn(
        "min-h-media-lg max-h-48 overflow-y-auto resize-none flex-1 rounded-none border-0 bg-transparent dark:bg-transparent shadow-none focus-visible:ring-0",
        className,
      )}
      {...props}
    />
  );
});
