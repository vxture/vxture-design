import { render, screen, fireEvent } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import {
  InputGroup,
  InputGroupInput,
  InputGroupAddon,
} from "../src/components/base/form/InputGroup";
import { SegmentedControl } from "../src/components/base/form/SegmentedControl";
import {
  Tabs,
  TabsList,
  TabsTrigger,
} from "../src/components/base/navigation/Tabs";
import { Combobox } from "../src/components/composite/form/Combobox";
import { Toggle } from "../src/components/base/form/Toggle";

describe("compound default size", () => {
  it("omitted sizes resolve to default on actual interactive compositions", () => {
    render(
      <>
        <InputGroup>
          <InputGroupAddon>$</InputGroupAddon>
          <InputGroupInput aria-label="Amount" />
        </InputGroup>
        <SegmentedControl
          value="a"
          items={[{ value: "a", label: "A" }]}
          onChange={() => {}}
          ariaLabel="Mode"
        />
        <Tabs defaultValue="a">
          <TabsList aria-label="Sections">
            <TabsTrigger value="a">Section</TabsTrigger>
          </TabsList>
        </Tabs>
        <Combobox items={[]} />
        <Toggle>Filter</Toggle>
      </>,
    );
    for (const element of [
      screen.getByLabelText("Amount").parentElement,
      screen.getByRole("radiogroup"),
      screen.getByRole("tablist"),
      screen.getByRole("combobox"),
      screen.getByRole("button", { name: "Filter" }),
    ]) {
      expect(element).toHaveAttribute("data-size", "default");
      expect(element).toHaveClass("h-control-md");
    }
  });
  it("preference recipe remains fixed32 and compact text regardless of ordinary size", () => {
    const change = vi.fn();
    render(
      <SegmentedControl
        size="xl"
        variant="preference"
        value="a"
        items={[
          { value: "a", label: "First" },
          { value: "b", label: "Disabled", disabled: true },
          { value: "c", label: "Last" },
        ]}
        onChange={change}
      />,
    );
    expect(screen.getByRole("radiogroup")).toHaveClass("h-icon-xl");
    expect(screen.getByRole("radio", { name: "First" })).toHaveClass(
      "text-label-small",
    );
    fireEvent.keyDown(screen.getByRole("radio", { name: "First" }), {
      key: "ArrowRight",
    });
    expect(change).toHaveBeenCalledWith("c");
  });
  it("Tabs content inherits each declared size while md remains compatible", () => {
    const { rerender } = render(
      <Tabs>
        <TabsList size="xl">
          <TabsTrigger value="a">A</TabsTrigger>
        </TabsList>
      </Tabs>,
    );
    expect(screen.getByRole("tab")).toHaveClass("px-lg", "text-body-large");
    rerender(
      <Tabs>
        <TabsList size="md">
          <TabsTrigger value="a">A</TabsTrigger>
        </TabsList>
      </Tabs>,
    );
    expect(screen.getByRole("tab")).toHaveClass("px-sm", "text-label");
    expect(screen.getByRole("tablist")).toHaveClass("h-control-md");
  });
});
