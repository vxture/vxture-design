import { useState } from "react";

/** Controlled or local visibility; coordination belongs to the application host. */
export interface ShellPanelControl {
  readonly open?: boolean | undefined;
  readonly defaultOpen?: boolean | undefined;
  readonly onOpenChange?: ((open: boolean) => void) | undefined;
}
export function useShellPanelControl(props: ShellPanelControl) {
  const [local, setLocal] = useState(props.defaultOpen ?? false);
  const open = props.open ?? local;
  const change = (next: boolean) => {
    if (props.open === undefined) setLocal(next);
    props.onOpenChange?.(next);
  };
  return [open, change] as const;
}
