import * as React from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { it, expect, vi } from "vitest";
import { Rating } from "../src/components/base/form/Rating";
import { Badge } from "../src/components/base/display/Badge";
import {
  Tooltip,
  TooltipProvider,
  TooltipTrigger,
  TooltipContent,
} from "../src/components/base/overlay/Tooltip";
it("rating supports arrow selection and Space clear without submitting its form", async () => {
  const user = userEvent.setup(),
    submit = vi.fn();
  function Demo() {
    const [value, setValue] = React.useState<number | null>(2);
    return (
      <form
        onSubmit={(e) => {
          e.preventDefault();
          submit();
        }}
      >
        <Rating value={value} onValueChange={setValue} aria-label="Rating" />
        <output>{value ?? "empty"}</output>
      </form>
    );
  }
  render(<Demo />);
  await user.tab();
  await user.keyboard("{ArrowRight}");
  expect(screen.getByRole("radio", { name: "3 out of 5" })).toBeChecked();
  await user.keyboard(" ");
  expect(screen.getByText("empty")).toBeInTheDocument();
  expect(submit).not.toHaveBeenCalled();
});
it("native presentation render preserves child props, cancellation and both refs", async () => {
  const user = userEvent.setup(),
    outer = React.createRef<HTMLSpanElement>(),
    inner = React.createRef<HTMLAnchorElement>(),
    parent = vi.fn(),
    child = vi.fn((e: React.MouseEvent) => {
      e.preventDefault();
      (
        e as React.MouseEvent & { preventBaseUIHandler: () => void }
      ).preventBaseUIHandler();
    });
  render(
    <Badge
      ref={outer}
      onClick={parent}
      render={<a href="#detail" ref={inner} onClick={child} data-child="yes" />}
    >
      Linked badge
    </Badge>,
  );
  const link = screen.getByRole("link");
  expect(outer.current).toBe(link);
  expect(inner.current).toBe(link);
  expect(link).toHaveAttribute("data-child", "yes");
  await user.click(link);
  expect(child).toHaveBeenCalledOnce();
  expect(parent).not.toHaveBeenCalled();
});
it("tooltip text is programmatically associated with the trigger", async () => {
  const user = userEvent.setup();
  render(
    <TooltipProvider delay={0}>
      <Tooltip>
        <TooltipTrigger>Details</TooltipTrigger>
        <TooltipContent>Help text</TooltipContent>
      </Tooltip>
    </TooltipProvider>,
  );
  const trigger = screen.getByRole("button", { name: "Details" });
  await user.hover(trigger);
  const tooltip = await screen.findByRole("tooltip");
  expect(trigger).toHaveAttribute("aria-describedby", tooltip.id);
  expect(trigger).toHaveAccessibleDescription("Help text");
});
