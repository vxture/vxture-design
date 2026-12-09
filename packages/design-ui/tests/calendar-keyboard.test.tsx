import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { Calendar } from "../src/components/base/display/Calendar";

describe("Calendar keyboard focus", () => {
  it("focuses the selected day and moves actual focus across a month boundary", async () => {
    const user = userEvent.setup();
    render(
      <Calendar
        mode="single"
        defaultMonth={new Date(2026, 0, 1)}
        selected={new Date(2026, 0, 31)}
        autoFocus
        showOutsideDays={false}
      />,
    );
    const selected = screen.getByRole("button", { name: /January 31st/ });
    expect(selected).toHaveFocus();
    await user.keyboard("{ArrowRight}");
    const next = screen.getByRole("button", { name: /February 1st/ });
    expect(next).toHaveFocus();
    await user.keyboard("{ArrowLeft}");
    expect(screen.getByRole("button", { name: /January 31st/ })).toHaveFocus();
  });
});
