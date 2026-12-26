/**
 * Controlled shell visuals. Hosts own requests, routing, scroll detection and lifecycle.
 * @package @vxture/design-system
 * @layer Presentation
 * @category Components - Shell
 * @author AI-Generated
 * @date 2026-12-01
 */
import { forwardRef } from "react";
import { Icon, Input } from "@vxture/design-ui";
import { ShellIconButton } from "./ShellChrome";
import { ShellPanelRow, ShellPanelSection } from "./ShellPanel";

export interface ShellSearchFieldProps {
  readonly value: string;
  readonly label: string;
  readonly closeLabel: string;
  readonly onChange: (value: string) => void;
  readonly onClose: () => void;
  readonly onSubmit: () => void;
}
/** @deprecated Use ShellSearchBox for global search and CommandInput for an embedded command surface. */
export const ShellSearchField = forwardRef<
  HTMLInputElement,
  ShellSearchFieldProps
>(function ShellSearchField(
  { value, label, closeLabel, onChange, onClose, onSubmit },
  ref,
) {
  return (
    <div role="search" className="flex min-w-0 items-center gap-xs">
      <Input
        ref={ref}
        aria-label={label}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        onKeyDown={(event) => {
          if (event.key === "Escape") {
            event.preventDefault();
            onClose();
          }
          if (event.key === "Enter" && !event.nativeEvent.isComposing)
            onSubmit();
        }}
      />
      <ShellIconButton icon="x" label={closeLabel} onClick={onClose} />
    </div>
  );
});

export interface ShellSearchResultsProps {
  readonly title: string;
  readonly items: readonly { readonly id: string; readonly label: string }[];
  readonly onSelect: (id: string) => void;
}
/** @deprecated Use ShellSearchBox groups or CommandList for an embedded command surface. */
export function ShellSearchResults({
  title,
  items,
  onSelect,
}: ShellSearchResultsProps) {
  return (
    <div aria-live="polite">
      <ShellPanelSection title={title}>
        {items.map((item) => (
          <ShellPanelRow
            key={item.id}
            label={item.label}
            onClick={() => onSelect(item.id)}
          />
        ))}
      </ShellPanelSection>
    </div>
  );
}

export interface ShellScrollFeedbackProps {
  readonly visible: boolean;
  readonly atEnd: boolean;
  /** @deprecated The indicator disappears at the end of the content. */
  readonly endLabel?: string;
  readonly scrollLabel: string;
  /** @deprecated The indicator is informational and never invokes scrolling. */
  readonly onScroll?: () => void;
}
/** Positioned against the viewport; the host supplies actual scroll-region state. */
export function ShellScrollFeedback({
  visible,
  atEnd,
  scrollLabel,
}: ShellScrollFeedbackProps) {
  if (!visible || atEnd) return null;
  return (
    <div
      aria-live="polite"
      data-slot="shell-scroll-feedback"
      className="pointer-events-none fixed inset-x-0 bottom-[calc(var(--spacing)*2+env(safe-area-inset-bottom))] flex items-center justify-center gap-xs text-body-small text-muted-foreground"
    >
      <span className="sr-only">{scrollLabel}</span>
      <Icon name="caret-double-down" size="sm" aria-hidden="true" />
    </div>
  );
}
