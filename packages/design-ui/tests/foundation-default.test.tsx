import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Button } from "../src/components/base/form/Button";
import { Input } from "../src/components/base/form/Input";
import { NativeSelect } from "../src/components/base/form/NativeSelect";
import { Textarea } from "../src/components/base/form/Textarea";
import { Badge } from "../src/components/base/display/Badge";
import { Icon } from "../src/icons";
import { Checkbox } from "../src/components/base/form/Checkbox";
import {
  RadioGroup,
  RadioGroupItem,
} from "../src/components/base/form/RadioGroup";
import { Switch } from "../src/components/base/form/Switch";

describe("foundation defaults and migration", () => {
  it("omission means default; md retains the previous single-line geometry", () => {
    render(
      <>
        <Button>Save</Button>
        <Button size="md">Legacy</Button>
        <Input aria-label="Name" />
        <NativeSelect aria-label="Choice">
          <option>One</option>
        </NativeSelect>
      </>,
    );
    for (const e of [
      screen.getByText("Save"),
      screen.getByLabelText("Name"),
      screen.getByLabelText("Choice"),
    ]) {
      expect(e).toHaveAttribute("data-size", "default");
      expect(e).toHaveClass("h-control-md");
    }
    expect(screen.getByText("Legacy")).toHaveClass("h-control-md");
  });
  it("annotation default stays 20px; it never inherits the 32px control scale", () => {
    render(
      <>
        <Badge>Default</Badge>
        <Badge size="sm">Small</Badge>
        <Badge size="lg">Large</Badge>
        <Badge size="md">Legacy medium</Badge>
      </>,
    );
    expect(screen.getByText("Default")).toHaveClass("h-badge-sm");
    expect(screen.getByText("Small")).toHaveClass("h-badge-xs");
    expect(screen.getByText("Large")).toHaveClass("h-badge-md");
    expect(screen.getByText("Legacy medium")).toHaveClass("h-badge-md");
    expect(screen.getByText("Default")).not.toHaveClass("h-control-md");
  });
  it("textarea has independent three-size minimums; md aliases default", () => {
    render(
      <>
        <Textarea aria-label="Small" size="sm" />
        <Textarea aria-label="Default" />
        <Textarea aria-label="Large" size="lg" />
        <Textarea aria-label="Legacy" size="md" />
      </>,
    );
    for (const [name, cls] of [
      ["Small", "min-h-16"],
      ["Default", "min-h-20"],
      ["Large", "min-h-24"],
      ["Legacy", "min-h-20"],
    ])
      expect(screen.getByLabelText(name!)).toHaveClass(cls!);
  });
  it("default icon is 16px; explicit legacy md stays 20px", () => {
    const { container } = render(
      <>
        <Icon name="check" />
        <Icon name="check" size="md" />
      </>,
    );
    expect(container.querySelectorAll("svg")[0]).toHaveAttribute("width", "16");
    expect(container.querySelectorAll("svg")[1]).toHaveAttribute("width", "20");
  });
  it("graphical choices use bounded hit regions and stable radio dots", () => {
    render(
      <>
        <Checkbox aria-label="Consent" />
        <RadioGroup defaultValue="one">
          <RadioGroupItem aria-label="Plan" value="one" />
        </RadioGroup>
        <Switch aria-label="Alerts" />
      </>,
    );
    for (const role of ["checkbox", "radio", "switch"] as const) {
      expect(screen.getByRole(role)).toHaveClass("after:-inset-1");
      expect(screen.getByRole(role)).not.toHaveClass("after:-inset-x-lg");
    }
    expect(screen.getByRole("radio").querySelector(".size-2")).not.toBeNull();
  });
});
