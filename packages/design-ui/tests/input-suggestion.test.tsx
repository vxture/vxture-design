import * as React from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { Input } from "../src/components/base/form/Input";
import { Textarea } from "../src/components/base/form/Textarea";
import {
  InputGroup,
  InputGroupInput,
} from "../src/components/base/form/InputGroup";
import { useInputSuggestion } from "../src/hooks/useInputSuggestion";

type Kind = "input" | "group" | "textarea" | "number";
function Demo({
  kind = "input",
  disabled = false,
  readOnly = false,
  initial = "",
  onAccept = () => {},
  hostKeyDown,
}: {
  kind?: Kind;
  disabled?: boolean;
  readOnly?: boolean;
  initial?: string;
  onAccept?: (value: string) => void;
  hostKeyDown?: React.KeyboardEventHandler<
    HTMLInputElement | HTMLTextAreaElement
  >;
}) {
  const [value, setValue] = React.useState(initial);
  const suggestion = kind === "number" ? "1280.00" : "Suggested name";
  const field = useInputSuggestion({
    value,
    suggestion,
    disabled,
    readOnly,
    ...(hostKeyDown ? { onKeyDown: hostKeyDown } : {}),
    onValueChange: (next) => {
      setValue(next);
      onAccept(next);
    },
  });
  const props = { ...field.inputProps, name: "value", "aria-label": "Value" };
  return (
    <form data-testid="form">
      {kind === "textarea" ? (
        <Textarea {...props} />
      ) : kind === "group" ? (
        <InputGroup>
          <InputGroupInput {...props} />
        </InputGroup>
      ) : (
        <Input {...props} type={kind === "number" ? "number" : "text"} />
      )}
      <button
        type="button"
        disabled={!field.canAccept}
        onClick={field.acceptSuggestion}
      >
        Accept
      </button>
    </form>
  );
}
const submitted = () =>
  new FormData(screen.getByTestId("form") as HTMLFormElement).get("value");

describe.each(["input", "group", "textarea"] as const)(
  "%s suggestion",
  (kind) => {
    it("keeps suggestions out of submission until explicitly accepted by the right arrow", async () => {
      const user = userEvent.setup();
      const change = vi.fn();
      render(<Demo kind={kind} onAccept={change} />);
      const input = screen.getByRole("textbox");
      expect(input).toHaveAttribute("placeholder", "Suggested name");
      expect(submitted()).toBe("");
      expect(change).not.toHaveBeenCalled();
      await user.click(input);
      await user.keyboard("{ArrowRight}");
      expect(input).toHaveValue("Suggested name");
      expect(submitted()).toBe("Suggested name");
      expect(change).toHaveBeenCalledExactlyOnceWith("Suggested name");
      await user.keyboard("{ArrowRight}");
      expect(change).toHaveBeenCalledTimes(1);
      expect(input).not.toHaveAttribute("aria-keyshortcuts");
    });
    it("supports button acceptance and allows editing the accepted value", async () => {
      const user = userEvent.setup();
      render(<Demo kind={kind} />);
      await user.click(screen.getByRole("button", { name: "Accept" }));
      const input = screen.getByRole("textbox");
      await user.clear(input);
      await user.type(input, "My own value");
      await user.keyboard("{ArrowRight}");
      expect(submitted()).toBe("My own value");
      expect(screen.getByRole("button")).toBeDisabled();
    });
    it("submits native defaultValue immediately without any typing", () => {
      const props = { name: "value", defaultValue: "Already valid" };
      render(
        <form data-testid="form">
          {kind === "textarea" ? (
            <Textarea {...props} />
          ) : kind === "group" ? (
            <InputGroup>
              <InputGroupInput {...props} />
            </InputGroup>
          ) : (
            <Input {...props} />
          )}
        </form>,
      );
      expect(submitted()).toBe("Already valid");
    });
  },
);

it("preserves composition, modifier shortcuts, other arrow keys and host cancellation", () => {
  const change = vi.fn();
  const { rerender } = render(<Demo onAccept={change} />);
  const input = screen.getByRole("textbox");
  for (const flags of [
    { isComposing: true },
    { keyCode: 229 },
    { ctrlKey: true },
    { metaKey: true },
    { altKey: true },
    { shiftKey: true },
  ])
    fireEvent.keyDown(input, { key: "ArrowRight", ...flags });
  fireEvent.keyDown(input, { key: "ArrowLeft" });
  expect(change).not.toHaveBeenCalled();
  rerender(<Demo onAccept={change} hostKeyDown={(e) => e.preventDefault()} />);
  fireEvent.keyDown(input, { key: "ArrowRight" });
  expect(change).not.toHaveBeenCalled();
});

it.each([{ disabled: true }, { readOnly: true }])(
  "does not accept in a non-editable field: %o",
  (flags) => {
    const change = vi.fn();
    render(<Demo {...flags} onAccept={change} />);
    fireEvent.keyDown(screen.getByRole("textbox"), { key: "ArrowRight" });
    expect(screen.getByRole("button")).toBeDisabled();
    expect(change).not.toHaveBeenCalled();
  },
);

it("does not replace a real value or caret selection", async () => {
  const user = userEvent.setup();
  const change = vi.fn();
  render(<Demo initial="My name" onAccept={change} />);
  const input = screen.getByRole("textbox") as HTMLInputElement;
  input.focus();
  input.setSelectionRange(0, 2);
  await user.keyboard("{ArrowRight}");
  expect(input).toHaveValue("My name");
  expect(change).not.toHaveBeenCalled();
});

it("accepts a numeric suggestion with native null selection bounds", async () => {
  const user = userEvent.setup();
  render(<Demo kind="number" />);
  const input = screen.getByRole("spinbutton");
  await user.click(input);
  await user.keyboard("{ArrowRight}");
  expect(input).toHaveValue(1280);
  expect(Number(submitted())).toBe(1280);
});
