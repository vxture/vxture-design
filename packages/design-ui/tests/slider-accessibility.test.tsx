import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { Slider } from "../src/components/base/form/Slider";

describe("Slider accessible input", () => {
  it("names the real keyboard input and submits its changed value", async () => {
    const user = userEvent.setup();
    const { container } = render(
      <form>
        <span id="volume-label">Volume</span>
        <Slider
          name="volume"
          aria-labelledby="volume-label"
          defaultValue={[40]}
        />
      </form>,
    );
    const input = screen.getByRole("slider", { name: "Volume" });
    await user.tab();
    expect(input).toHaveFocus();
    await user.keyboard("{ArrowRight}");
    expect(input).toHaveValue("41");
    expect(new FormData(container.querySelector("form")!).get("volume")).toBe(
      "41",
    );
  });
});
