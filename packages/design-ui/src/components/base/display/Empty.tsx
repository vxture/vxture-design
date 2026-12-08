import { textRoles } from "../../../styles/recipes";
import type { HTMLAttributes, Ref } from "react";
import { cn } from "../../../utils/cn";

export function Empty({
  className,
  ...props
}: HTMLAttributes<HTMLDivElement> & { ref?: Ref<HTMLDivElement> }) {
  return (
    <div
      data-slot="empty"
      className={cn(
        "flex min-w-0 flex-col items-center justify-center gap-lg rounded-lg border border-dashed border-border p-xl text-center",
        className,
      )}
      {...props}
    />
  );
}
export function EmptyHeader({
  className,
  ...props
}: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      data-slot="empty-header"
      className={cn(
        "flex max-w-content-narrow-lg flex-col items-center gap-xs",
        className,
      )}
      {...props}
    />
  );
}
export function EmptyTitle({
  className,
  ...props
}: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      data-slot="empty-title"
      className={cn(textRoles.panelTitle, className)}
      {...props}
    />
  );
}
export function EmptyDescription({
  className,
  ...props
}: HTMLAttributes<HTMLParagraphElement>) {
  return (
    <p
      data-slot="empty-description"
      className={cn(textRoles.description, className)}
      {...props}
    />
  );
}
export function EmptyContent({
  className,
  ...props
}: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      data-slot="empty-content"
      className={cn(
        "flex w-full min-w-0 flex-col items-center gap-md",
        className,
      )}
      {...props}
    />
  );
}
export function EmptyMedia({
  className,
  variant = "default",
  ...props
}: HTMLAttributes<HTMLDivElement> & { variant?: "default" | "icon" }) {
  return (
    <div
      data-slot="empty-media"
      className={cn(
        "flex shrink-0 items-center justify-center",
        variant === "icon" &&
          "size-media-sm rounded-lg bg-muted text-foreground",
        className,
      )}
      {...props}
    />
  );
}
