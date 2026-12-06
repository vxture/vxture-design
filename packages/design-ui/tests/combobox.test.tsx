import * as React from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { it, expect, vi } from "vitest";
import {
  Combobox,
  ComboboxInput,
  ComboboxContent,
  ComboboxList,
  ComboboxItem,
  ComboboxEmpty,
} from "../src/components/composite/form/Combobox";
it("official composition filters, selects by keyboard and clears without submitting", async () => {
  const user = userEvent.setup(),
    submit = vi.fn();
  function Demo() {
    const [value, setValue] = React.useState<string | null>(null);
    return (
      <form
        onSubmit={(e) => {
          e.preventDefault();
          submit();
        }}
      >
        <Combobox
          items={["React", "Vue"]}
          value={value}
          onValueChange={setValue}
        >
          <ComboboxInput aria-label="Technology" showClear />
          <ComboboxContent>
            <ComboboxEmpty>No results</ComboboxEmpty>
            <ComboboxList>
              {(item: string) => (
                <ComboboxItem value={item} key={item}>
                  {item}
                </ComboboxItem>
              )}
            </ComboboxList>
          </ComboboxContent>
        </Combobox>
        <output>{value ?? "empty"}</output>
      </form>
    );
  }
  render(<Demo />);
  await user.type(screen.getByRole("combobox", { name: "Technology" }), "Vu");
  expect(await screen.findByRole("option", { name: "Vue" })).toBeVisible();
  expect(
    screen.queryByRole("option", { name: "React" }),
  ).not.toBeInTheDocument();
  await user.keyboard("{ArrowDown}{Enter}");
  expect(screen.getByText("Vue", { selector: "output" })).toBeInTheDocument();
  await user.click(screen.getByRole("button", { name: /clear/i }));
  expect(screen.getByText("empty")).toBeInTheDocument();
  expect(submit).not.toHaveBeenCalled();
});
