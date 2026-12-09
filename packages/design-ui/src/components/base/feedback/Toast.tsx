"use client";
import * as React from "react";
import { Toast as Primitive } from "@base-ui/react/toast";
import { cn } from "../../../utils/cn";
import { Icon } from "../../../icons";
import { toneIcons, type Tone } from "../../tone";
import { overlayStackClass, type OverlayPosition } from "../../overlayPosition";
import { Button } from "../form/Button";
import {
  notificationColumns,
  notificationTitle,
  notificationIcon,
  notificationActions,
  notificationTextColumn,
  notificationActionColumn,
  notificationCloseColumn,
} from "./notification-layout";
export type ToastTone = Tone;
export interface ToastInput {
  id?: string;
  tone?: Tone;
  title: string;
  description?: string;
  duration?: number;
  /** Base UI action button props; product owns the action and its wording. */
  actionProps?: React.ComponentPropsWithoutRef<"button">;
}
export interface ToastProviderProps {
  children: React.ReactNode;
  regionLabel?: string;
  dismissLabel?: string;
  position?: OverlayPosition;
}
const TONE_CLS: Record<ToastTone, string> = {
  neutral: "border-border text-muted-foreground",
  brand: "border-primary-border text-primary-text",
  info: "border-info-border text-info-text",
  success: "border-success-border text-success-text",
  warning: "border-warning-border text-warning-text",
  danger: "border-destructive-border text-destructive-text",
};

export function ToastProvider({
  children,
  regionLabel = "Notifications",
  dismissLabel = "Dismiss notification",
  position = "top-right",
}: ToastProviderProps) {
  return (
    <Primitive.Provider limit={10}>
      {children}
      <ToastViewport
        regionLabel={regionLabel}
        dismissLabel={dismissLabel}
        position={position}
      />
    </Primitive.Provider>
  );
}
function ToastViewport({
  regionLabel,
  dismissLabel,
  position,
}: Required<Omit<ToastProviderProps, "children">>) {
  const manager = Primitive.useToastManager<{ tone: Tone }>();
  return (
    <Primitive.Portal>
      <Primitive.Viewport
        role="region"
        aria-label={regionLabel}
        className={cn(
          "pointer-events-none fixed z-toast flex gap-sm p-lg",
          overlayStackClass[position],
        )}
      >
        {manager.toasts.map((item) => {
          const tone = item.data?.tone ?? "neutral",
            icon = toneIcons[tone];
          return (
            <Primitive.Root
              key={item.id}
              toast={item}
              data-slot="toast"
              className={cn(
                "pointer-events-auto w-full max-w-panel-sm items-start rounded-lg border bg-popover p-md shadow-notification",
                notificationColumns(!!icon),
                TONE_CLS[tone],
              )}
            >
              {icon ? (
                <span
                  data-slot="notification-icon"
                  className={notificationIcon}
                >
                  <Icon name={icon} size="sm" />
                </span>
              ) : null}
              <Primitive.Content className="contents">
                <Primitive.Title
                  data-slot="notification-title"
                  className={cn(
                    notificationTitle,
                    notificationTextColumn(!!icon),
                  )}
                />
                {item.description ? (
                  <Primitive.Description
                    data-slot="notification-description"
                    className={cn(
                      "row-start-2 col-end-[-1] min-w-0 break-words text-body-small text-muted-foreground",
                      notificationTextColumn(!!icon),
                    )}
                  />
                ) : null}
                {item.actionProps ? (
                  <div
                    data-slot="notification-actions"
                    className={cn(
                      notificationActions,
                      notificationActionColumn(!!icon),
                    )}
                  >
                    <Primitive.Action
                      render={<Button variant="outline" size="default" />}
                    />
                  </div>
                ) : null}
              </Primitive.Content>
              <Primitive.Close
                render={
                  <Button
                    variant="ghost"
                    size="icon-default"
                    aria-label={dismissLabel}
                  />
                }
                data-slot="notification-close"
                className={cn(
                  "row-start-1 text-inherit",
                  notificationCloseColumn(!!icon),
                )}
              >
                <Icon name="x" size="sm" />
              </Primitive.Close>
            </Primitive.Root>
          );
        })}
      </Primitive.Viewport>
    </Primitive.Portal>
  );
}
/** Product convenience interface; Base UI owns queue, dismissal and timers. */
export function useToast() {
  const { add, close } = Primitive.useToastManager<{ tone: Tone }>();
  return React.useMemo(
    () => ({
      toast: (input: ToastInput) =>
        add({
          ...(input.id ? { id: input.id } : {}),
          title: input.title,
          description: input.description,
          timeout: Math.max(0, input.duration ?? 4000),
          ...(input.actionProps ? { actionProps: input.actionProps } : {}),
          priority: input.tone === "danger" ? "high" : "low",
          data: { tone: input.tone ?? "info" },
        }),
      dismiss: (id: string) => close(id),
    }),
    [add, close],
  );
}
export const useToastManager = Primitive.useToastManager;
export const createToastManager = Primitive.createToastManager;
