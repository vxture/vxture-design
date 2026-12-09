/**
 * Shared opt-in acceptance for host-owned text input suggestions.
 * @package @vxture/design-ui
 * @layer Presentation
 * @category Hooks
 */
import * as React from "react";

type TextControl = HTMLInputElement | HTMLTextAreaElement;

export interface UseInputSuggestionProps {
  readonly value: string;
  readonly onValueChange: (value: string) => void;
  readonly suggestion?: string;
  readonly disabled?: boolean;
  readonly readOnly?: boolean;
  readonly onKeyDown?: React.KeyboardEventHandler<TextControl>;
}

/**
 * Defaults remain native value/defaultValue. Suggestions are never submitted
 * until explicitly accepted. Spread inputProps on Input, InputGroupInput or
 * Textarea; the host retains the single source of truth and validation.
 */
export function useInputSuggestion({
  value,
  onValueChange,
  suggestion,
  disabled = false,
  readOnly = false,
  onKeyDown: hostKeyDown,
}: UseInputSuggestionProps) {
  const canAccept = !disabled && !readOnly && value === "" && !!suggestion;
  const acceptSuggestion = React.useCallback(() => {
    if (!canAccept || suggestion === undefined) return false;
    onValueChange(suggestion);
    return true;
  }, [canAccept, suggestion, onValueChange]);

  const onKeyDown = React.useCallback<React.KeyboardEventHandler<TextControl>>(
    (event) => {
      hostKeyDown?.(event);
      const input = event.currentTarget;
      if (
        event.defaultPrevented ||
        event.key !== "ArrowRight" ||
        event.altKey ||
        event.ctrlKey ||
        event.metaKey ||
        event.shiftKey ||
        event.nativeEvent.isComposing ||
        event.nativeEvent.keyCode === 229 ||
        input.disabled ||
        input.readOnly ||
        input.value !== "" ||
        (input.selectionStart !== null &&
          input.selectionStart !== input.selectionEnd)
      )
        return;
      if (acceptSuggestion()) event.preventDefault();
    },
    [acceptSuggestion, hostKeyDown],
  );

  return {
    canAccept,
    acceptSuggestion,
    inputProps: {
      value,
      disabled,
      readOnly,
      onChange: (event: React.ChangeEvent<TextControl>) =>
        onValueChange(event.currentTarget.value),
      onKeyDown,
      ...(canAccept
        ? { placeholder: suggestion, "aria-keyshortcuts": "ArrowRight" }
        : {}),
    },
  };
}
