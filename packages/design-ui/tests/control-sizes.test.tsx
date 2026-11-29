import { render, screen, fireEvent } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import { Input } from "../src/components/base/form/Input";
import { NativeSelect } from "../src/components/base/form/NativeSelect";
import {
  InputGroup,
  InputGroupInput,
} from "../src/components/base/form/InputGroup";
import { Combobox } from "../src/components/composite/form/Combobox";
import { SegmentedControl } from "../src/components/base/form/SegmentedControl";
import { Button } from "../src/components/base/form/Button";
import { Badge } from "../src/components/base/display/Badge";
const sizes = ["xs", "sm", "md", "lg", "xl"] as const;
describe("common control size contract", () => {
  it.each(sizes)(
    "%s is forwarded to real controls, never leaked into native HTML size",
    (size) => {
      render(
        <>
          <Input size={size} htmlSize={18} aria-label="value" />
          <NativeSelect size={size} aria-label="choice">
            <option>One</option>
          </NativeSelect>
          <InputGroup size={size}>
            <InputGroupInput aria-label="amount" />
          </InputGroup>
          <Combobox size={size} items={[]} />
        </>,
      );
      expect(screen.getByRole("textbox", { name: "value" })).toHaveClass(
        `h-control-${size}`,
      );
      expect(screen.getByRole("textbox", { name: "value" })).toHaveAttribute(
        "size",
        "18",
      );
      expect(screen.getByRole("combobox", { name: "choice" })).toHaveClass(
        `h-control-${size}`,
      );
      expect(
        screen.getByRole("combobox", { name: "choice" }),
      ).not.toHaveAttribute("size");
      expect(
        screen.getByRole("textbox", { name: "amount" }).parentElement,
      ).toHaveClass(`h-control-${size}`);
      expect(
        screen.getAllByRole("combobox").find((e) => e.tagName === "BUTTON"),
      ).toHaveAttribute("data-size", size);
    },
  );
  it("disabled choice cannot change and keyboard selection remains native", () => {
    const change = vi.fn();
    render(
      <SegmentedControl
        size="lg"
        ariaLabel="mode"
        value="one"
        onChange={change}
        items={[
          { value: "one", label: "One" },
          { value: "two", label: "Two", disabled: true },
          { value: "three", label: "Three" },
        ]}
      />,
    );
    fireEvent.keyDown(screen.getByRole("radio", { name: "One" }), {
      key: "ArrowRight",
    });
    expect(change).toHaveBeenCalledWith("three");
  });
  it("badge scale is independent; action retains an explicit xl target", () => {
    render(
      <>
        <Badge size="xs">Pro</Badge>
        <Button size="action">Continue</Button>
      </>,
    );
    expect(screen.getByText("Pro")).toHaveClass("h-badge-xs");
    expect(screen.getByRole("button")).toHaveClass("h-control-xl");
  });
});
