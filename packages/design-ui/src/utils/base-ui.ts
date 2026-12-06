import type { CSSProperties } from "react";

/** DS wrappers own their visual recipe; Base UI owns state and interaction. */
export type DSBaseProps<Props> = Omit<Props, "className" | "style"> & {
  className?: string | undefined;
  style?: CSSProperties | undefined;
};
