"use client";

/**
 * DatePicker.tsx - 日期选择。
 * @package @vxture/design-ui
 * @layer Presentation
 * @category Components - Pattern
 *
 * 上游把 date picker 当组合示例（Button + Popover + Calendar）不出成品件，
 * 这里落成 pattern。展示格式用 Intl.DateTimeFormat("zh-CN")——格式化是平台
 * 自带的能力，不为一行日期引 date-fns。
 *
 * onValueChange 会收到 undefined：再点已选中的那天是取消选择，这是日历的
 * 原生语义，吞掉它调用方就做不出"可清空"的字段。
 */

import * as React from "react";
import type { DateRange } from "react-day-picker";
export type { DateRange } from "react-day-picker";
import { type ControlSize } from "../../../styles/recipes";
import { cn } from "../../../utils/cn";
import { Icon } from "../../../icons";
import { Button } from "../../base/form/Button";
import { Calendar } from "../../base/display/Calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "../../base/overlay/Popover";

interface DatePickerCommonProps {
  readonly placeholder?: string;
  readonly disabled?: boolean;
  readonly className?: string;
  readonly size?: ControlSize;
}
export type DatePickerProps = DatePickerCommonProps &
  (
    | {
        readonly mode?: "single";
        readonly value?: Date;
        readonly onValueChange?: (value?: Date) => void;
      }
    | {
        readonly mode: "range";
        readonly value?: DateRange;
        readonly onValueChange?: (value?: DateRange) => void;
      }
  );

const formatter = new Intl.DateTimeFormat("zh-CN", { dateStyle: "long" });

export function DatePicker(props: DatePickerProps) {
  const {
    placeholder = "Pick a date",
    disabled = false,
    className,
    size = "default",
  } = props;
  const [open, setOpen] = React.useState(false);
  const label =
    props.mode === "range"
      ? props.value?.from
        ? `${formatter.format(props.value.from)} – ${props.value.to ? formatter.format(props.value.to) : "…"}`
        : placeholder
      : props.value
        ? formatter.format(props.value)
        : placeholder;
  const hasValue = props.mode === "range" ? !!props.value?.from : !!props.value;
  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger
        render={
          <Button
            variant="outline"
            size={size}
            disabled={disabled}
            className={cn("w-fit max-w-full min-w-0 justify-start", className)}
          >
            <Icon name="calendar" size="sm" data-icon="inline-start" />
            <span
              className={cn(
                "min-w-0 truncate",
                !hasValue && "text-muted-foreground",
              )}
            >
              {label}
            </span>
          </Button>
        }
      />
      <PopoverContent
        align="start"
        className="max-h-(--available-height) max-w-(--available-width) w-auto overflow-y-auto p-0"
      >
        {props.mode === "range" ? (
          <Calendar
            mode="range"
            numberOfMonths={2}
            fixedWeeks
            {...(props.value ? { selected: props.value } : {})}
            {...(props.value?.from ? { defaultMonth: props.value.from } : {})}
            onSelect={(next, day) => {
              // A new range always starts with an open endpoint; the second
              // selection may be the same day. Keep DayPicker's range ordering.
              if (!props.value?.from || props.value.to) {
                props.onValueChange?.({ from: day });
              } else {
                props.onValueChange?.(next);
                if (next?.from && next.to) setOpen(false);
              }
            }}
          />
        ) : (
          <Calendar
            mode="single"
            {...(props.value
              ? { selected: props.value, defaultMonth: props.value }
              : {})}
            onSelect={(next) => {
              props.onValueChange?.(next);
              setOpen(false);
            }}
          />
        )}
      </PopoverContent>
    </Popover>
  );
}
