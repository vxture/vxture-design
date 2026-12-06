import {
  createContext,
  useContext,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";

export const CONTENT_WIDTH_LIMITS = {
  narrow: 1200,
  default: 1536,
  wide: 1920,
} as const;
export type ContentWidth = keyof typeof CONTENT_WIDTH_LIMITS;
type WidthContext = {
  value: ContentWidth;
  setValue: (value: ContentWidth) => void;
  limits: Record<ContentWidth, number>;
};
const Context = createContext<WidthContext | null>(null);

/** Controlled values outrank session-local state. Applications own storage. */
export function ContentWidthProvider({
  children,
  value,
  onValueChange,
  defaultValue = "default",
  limits,
}: {
  children: ReactNode;
  value?: ContentWidth;
  onValueChange?: (value: ContentWidth) => void;
  defaultValue?: ContentWidth;
  limits?: Partial<Record<ContentWidth, number>>;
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

/** Apply inside the center region; sidebars stay outside this width boundary. */
export function ContentWidthContainer({
  children,
  className,
  style,
}: {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
}) {
  const { value, limits } = useContentWidth();
  return (
    <div
      data-content-width={value}
      className={className}
      style={{
        width: "100%",
        maxWidth: limits[value],
        minWidth: 0,
        boxSizing: "border-box",
        marginInline: "auto",
        ...style,
      }}
    >
      {children}
    </div>
  );
}

export function useOptionalContentWidth() {
  return useContext(Context);
}
