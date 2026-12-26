import type { ReactNode } from "react";
import { cn } from "@vxture/design-ui";

/** Shared 24px artwork for 32px brand lockups. */
export function HeaderBrandMark({
  src,
  alt = "",
  className,
}: Readonly<{ src: string; alt?: string; className?: string | undefined }>) {
  return (
    <img
      src={src}
      alt={alt}
      aria-hidden={alt ? undefined : true}
      width={24}
      height={24}
      draggable={false}
      className={cn("vx-brand-mark", className)}
    />
  );
}

export function HeaderBrandWordmark({
  children,
  className,
}: Readonly<{ children: ReactNode; className?: string }>) {
  return (
    <span className={cn("vx-header-wordmark", className)}>{children}</span>
  );
}
