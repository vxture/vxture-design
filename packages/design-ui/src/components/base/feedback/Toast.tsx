"use client";
import * as React from "react";
import { Toast as Primitive } from "@base-ui/react/toast";
import { cn } from "../../../utils/cn";
import { Icon } from "../../../icons";
import { toneIcons, type Tone } from "../../tone";
import { overlayStackClass, type OverlayPosition } from "../../overlayPosition";
import { Button } from "../form/Button";
export type ToastTone = Tone;
export interface ToastInput {
  id?: string;
  tone?: Tone;
  title: string;
  description?: string;
  duration?: number;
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
              className={cn(
                "pointer-events-auto flex w-full max-w-panel-sm items-start gap-sm rounded-lg border bg-popover p-md shadow-notification",
                TONE_CLS[tone],
              )}
            >
              {icon && <Icon name={icon} size="sm" />}
              <Primitive.Content className="min-w-0 flex-1">
                <Primitive.Title className="text-title-default" />
                <Primitive.Description className="mt-2xs text-body-small text-muted-foreground" />
              </Primitive.Content>
              <Primitive.Close
                render={
                  <Button
                    variant="ghost"
                    size="icon-sm"
                    aria-label={dismissLabel}
                  />
                }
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
