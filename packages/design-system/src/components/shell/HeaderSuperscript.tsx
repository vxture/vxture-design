import type { ReactNode } from "react";
import { cn } from "@vxture/design-ui";

export function HeaderSuperscript({
  children,
  tone = "brand",
}: Readonly<{
  children: ReactNode;
  tone?: "brand" | "neutral";
}>) {
  return (
    <span
      data-slot="header-superscript"
      className={cn(
        "flex h-control-md shrink-0 items-start",
        typeof children === "string" && [
          "pt-2xs text-label-small",
          tone === "neutral" ? "text-muted-foreground" : "text-primary-text",
        ],
      )}
    >
      {children}
    </span>
  );
}
