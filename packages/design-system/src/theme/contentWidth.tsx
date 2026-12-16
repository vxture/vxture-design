import {
  createContext,
  useContext,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";
import { ShellContentRegion } from "@vxture/design-ui";

import { CONTENT_WIDTH_LIMITS } from "./content-width-values";
export { CONTENT_WIDTH_LIMITS } from "./content-width-values";
export type ContentWidth = keyof typeof CONTENT_WIDTH_LIMITS;
type WidthContext = {
  value: ContentWidth;
  setValue: (value: ContentWidth) => void;
  limits: Record<ContentWidth, number>;
  bootstrap: boolean;
};
const Context = createContext<WidthContext | null>(null);

/** Controlled values outrank session-local state. Applications own storage. */
export function ContentWidthProvider({
  children,
  value,
  onValueChange,
  defaultValue = "default",
  limits,
  bootstrap = false,
}: {
  children: ReactNode;
  value?: ContentWidth;
  onValueChange?: (value: ContentWidth) => void;
  defaultValue?: ContentWidth;
  limits?: Partial<Record<ContentWidth, number>>;
  /** Opt in only when the host sets --vx-content-width-boot before first paint. */
  bootstrap?: boolean;
}) {
  const [saved, setSaved] = useState(defaultValue);
  const resolved = { ...CONTENT_WIDTH_LIMITS } as Record<ContentWidth, number>;
  for (const key of Object.keys(resolved) as ContentWidth[]) {
    const next = limits?.[key];
    if (typeof next === "number" && Number.isFinite(next) && next > 0)
      resolved[key] = next;
  }
  return (
    <Context.Provider
      value={{
        value: value ?? saved,
        limits: resolved,
        bootstrap,
        setValue: (next) => {
          onValueChange?.(next);
          if (value !== undefined) return;
          setSaved(next);
        },
      }}
    >
      {children}
    </Context.Provider>
  );
}

export function useContentWidth() {
  const context = useContext(Context);
  if (!context)
    throw new Error("useContentWidth requires ContentWidthProvider");
  return context;
}

/**
 * Limits describe usable content. The centered page border-box adds its own two
 * gutters: default desktop 1440 + 48 + 48 = 1536. Sidebars stay outside it.
 * Use gutter="page" once at the shell boundary; page recipes add no outer inset.
 */
export function ContentWidthContainer({
  children,
  className,
  style,
  gutter = "none",
  blockInset = "content",
}: {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
  gutter?: "none" | "page";
  /** Fixed toolbars share the page's inline gutter without body/safe-area padding. */
  blockInset?: "content" | "none";
}) {
  const { value, limits, bootstrap } = useContentWidth();
  const width = bootstrap
    ? `var(--vx-content-width-boot, ${limits[value]}px)`
    : `${limits[value]}px`;
  const content = (
    <div
      data-content-width={value}
      className={className}
      style={{
        width: "100%",
        maxWidth: width,
        minWidth: 0,
        boxSizing: "border-box",
        marginInline: "auto",
        ...style,
      }}
    >
      {children}
    </div>
  );
  return gutter === "page" ? (
    <ShellContentRegion
      data-content-gutter="page"
      data-block-inset={blockInset}
      inset={blockInset === "none" ? "none" : "content"}
      className="vx-content-page"
      safeBottom={blockInset === "content"}
      style={{
        maxWidth: `calc(${width} + 2 * var(--vx-content-page-gutter))`,
        marginInline: "auto",
        boxSizing: "border-box",
        paddingInline: "var(--vx-content-page-gutter)",
      }}
    >
      {content}
    </ShellContentRegion>
  ) : (
    content
  );
}

export function useOptionalContentWidth() {
  return useContext(Context);
}
