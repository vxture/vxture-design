/** Visual preferences only. Applications own persistence and readiness. */
import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import type { Density } from "../density";
export type FontSizePreference = "small" | "default" | "large";

export type ThemeContextValue = {
  /** 当前实际渲染主题 */
  theme: "light" | "dark";
  /** 用户选择的主题模式 */
  mode: "light" | "dark" | "system";
  /** 设置主题模式 */
  setMode: (mode: "light" | "dark" | "system") => void;
  /** 切换亮暗主题 */
  toggle: () => void;
  /** 兼容既有调用方的主题设置方法 */
  setTheme: (theme: string) => void;
  /** 当前密度 */
  density: Density;
  /** 设置密度 */
  setDensity: (density: Density) => void;
  /** 当前字号偏好（契约键 vx-fontsize，由应用决定是否持久化） */
  fontSize: FontSizePreference;
  /** 设置字号偏好 */
  setFontSize: (fontSize: FontSizePreference) => void;
};

/**
 * ThemeProvider Props
 */
export type ThemeProviderProps = {
  /** 子组件 */
  readonly children: ReactNode;
  /** 默认主题模式 */
  readonly defaultMode?: "light" | "dark" | "system";
  /** 默认密度 */
  readonly defaultDensity?: Density;
};

// ─── Context ───────────────────────────────────────────────────────────────────

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

/** Host-controlled visual modes. No storage, cookies, readiness or platform effects. */
export function ControlledThemeProvider({
  children,
  value,
}: {
  readonly children: ReactNode;
  readonly value: ThemeContextValue;
}) {
  useEffect(() => {
    const root = document.documentElement;
    const previous = root.className;
    const previousSize = root.dataset.vxFontSize;
    const previousScheme = root.style.colorScheme;
    root.style.colorScheme = value.theme;
    root.classList.toggle("dark", value.theme === "dark");
    root.classList.remove(
      "density-compact",
      "density-default",
      "density-comfortable",
      "vx-font-small",
      "vx-font-default",
      "vx-font-large",
    );
    root.classList.add(`density-${value.density}`, `vx-font-${value.fontSize}`);
    root.dataset.vxFontSize = value.fontSize;
    return () => {
      // Restore only the visual modes owned by this root provider.
      const current = root.className
        .split(/\s+/)
        .filter(
          (name) =>
            !/^(?:dark|density-(?:compact|default|comfortable)|vx-font-(?:small|default|large))$/.test(
              name,
            ),
        );
      const owned = previous
        .split(/\s+/)
        .filter((name) =>
          /^(?:dark|density-(?:compact|default|comfortable)|vx-font-(?:small|default|large))$/.test(
            name,
          ),
        );
      root.className = [...current, ...owned].join(" ");
      if (previousSize === undefined) delete root.dataset.vxFontSize;
      else root.dataset.vxFontSize = previousSize;
      root.style.colorScheme = previousScheme;
    };
  }, [value.theme, value.density, value.fontSize]);
  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  );
}

/** Session-local visual state; persistent hosts use ControlledThemeProvider. */
export function ThemeProvider({
  children,
  defaultMode = "system",
  defaultDensity = "default",
}: ThemeProviderProps) {
  const [mode, setMode] = useState<"system" | "light" | "dark">(defaultMode);
  const [density, setDensity] = useState<Density>(defaultDensity);
  const [fontSize, setFontSize] = useState<FontSizePreference>("default");
  const [systemDark, setSystemDark] = useState(false);
  useEffect(() => {
    const query = window.matchMedia("(prefers-color-scheme: dark)");
    const update = () => setSystemDark(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);
  const theme = mode === "system" ? (systemDark ? "dark" : "light") : mode;
  return (
    <ControlledThemeProvider
      value={{
        mode,
        theme,
        density,
        fontSize,
        setMode,
        setDensity,
        setFontSize,
        toggle: () => setMode(theme === "dark" ? "light" : "dark"),
        setTheme: (next) => {
          if (next === "system" || next === "light" || next === "dark")
            setMode(next);
        },
      }}
    >
      {children}
    </ControlledThemeProvider>
  );
}
export function useTheme(): ThemeContextValue {
  const context = useContext(ThemeContext);
  if (!context) throw new Error("useTheme must be used within a ThemeProvider");
  return context;
}
