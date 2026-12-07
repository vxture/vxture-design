import * as React from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, it, vi } from "vitest";
import { FileTrigger } from "../src/components/composite/form/FileTrigger";

it("one tab stop opens the picker by keyboard without submitting", async () => {
  const user = userEvent.setup();
  const submit = vi.fn();
  const { container } = render(
    <form onSubmit={submit}>
      <FileTrigger onSelect={() => {}}>Pick</FileTrigger>
      <button type="button">Next</button>
    </form>,
  );
  const input = container.querySelector("input")!;
  const picker = vi.spyOn(input, "click");
  await user.tab();
  expect(screen.getByRole("button", { name: "Pick" })).toHaveFocus();
  await user.keyboard("{Enter}");
  expect(picker).toHaveBeenCalledTimes(1);
  await user.keyboard(" ");
  expect(picker).toHaveBeenCalledTimes(2);
  await user.tab();
  expect(screen.getByRole("button", { name: "Next" })).toHaveFocus();
  expect(submit).not.toHaveBeenCalled();
});
it("same-file retries emit files and cancellation emits nothing", async () => {
  const user = userEvent.setup();
  const selected = vi.fn();
  const { container } = render(
    <FileTrigger accept="image/png" multiple onSelect={selected}>
      Pick
    </FileTrigger>,
  );
  const input = container.querySelector("input")!;
  const file = new File(["png"], "sample.png", { type: "image/png" });
  await user.upload(input, file);
  await user.upload(input, file);
  expect(selected).toHaveBeenCalledTimes(2);
  expect(selected).toHaveBeenLastCalledWith([file]);
  expect(input.value).toBe("");
  fireEvent.change(input, { target: { files: [] } });
  expect(selected).toHaveBeenCalledTimes(2);
});
it("disabled trigger cannot open the picker", async () => {
  const user = userEvent.setup();
  const { container } = render(
    <FileTrigger disabled onSelect={() => {}}>
      Pick
    </FileTrigger>,
  );
  const picker = vi.spyOn(container.querySelector("input")!, "click");
  await user.click(screen.getByRole("button", { name: "Pick" }));
  expect(picker).not.toHaveBeenCalled();
});
