import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, it, vi } from "vitest";
import { ActionMenu } from "../src/components/composite/data/ActionMenu";
import { ContextMenuItem } from "../src/components/base/overlay/ContextMenu";
import { DropdownMenuItem } from "../src/components/base/overlay/DropdownMenu";

it("context and dropdown items share one implementation", () => {
  expect(ContextMenuItem).toBe(DropdownMenuItem);
});
it("groups preserve host order, align iconless rows, and show optional titles", async () => {
  const user = userEvent.setup();
  const selected = vi.fn();
  render(
    <ActionMenu
      groupLabels={{ modify: "Modify" }}
      items={[
        {
          id: "edit",
          label: "Edit",
          icon: "edit",
          group: "modify",
          shortcut: "F2",
          onSelect: selected,
        },
        { id: "rename", label: "Rename", group: "modify" },
        { id: "copy", label: "Copy", icon: "copy", group: "share" },
      ]}
    />,
  );
  await user.click(screen.getByRole("button", { name: "Open actions menu" }));
  await screen.findByRole("menu");
  const rows = screen.getAllByRole("menuitem");
  expect(
    rows.map(
      (row) => row.querySelector('[data-slot="menu-item-label"]')?.textContent,
    ),
  ).toEqual(["Edit", "Rename", "Copy"]);
  expect(
    rows.every((row) => row.querySelector('[data-slot="menu-item-leading"]')),
  ).toBe(true);
  expect(screen.getAllByRole("separator")).toHaveLength(1);
  expect(screen.getByRole("group", { name: "Modify" })).toContainElement(
    rows[0]!,
  );
  expect(rows[0]).toHaveAccessibleName("Edit");
  await user.click(rows[0]!);
  expect(selected).toHaveBeenCalledOnce();
});
it("links are whole-row native anchors with safe new-tab metadata", async () => {
  const user = userEvent.setup();
  render(
    <ActionMenu
      externalLabel="New tab"
      items={[
        {
          id: "open",
          label: "Details",
          icon: "eye",
          href: "https://example.com",
          target: "_blank",
        },
      ]}
    />,
  );
  await user.click(screen.getByRole("button", { name: "Open actions menu" }));
  const row = await screen.findByRole("menuitem", { name: "Details" });
  expect(row.tagName).toBe("A");
  expect(row).toHaveAccessibleDescription("New tab");
  expect(row).toHaveAttribute("href", "https://example.com");
  expect(row).toHaveAttribute("rel", "noopener noreferrer");
  expect(
    row.querySelector('[data-slot="menu-item-trailing"]'),
  ).toBeInTheDocument();
});
it("unnamed groups keep separators without an artificial operation title", async () => {
  const user = userEvent.setup();
  const selected = vi.fn();
  render(
    <ActionMenu
      items={[
        { id: "copy", label: "Copy", group: "share" },
        {
          id: "delete",
          label: "Delete",
          group: "danger",
          icon: "trash",
          danger: true,
          confirmExempt: "Undo is available",
          onSelect: selected,
        },
      ]}
    />,
  );
  await user.click(screen.getByRole("button", { name: "Open actions menu" }));
  await screen.findByRole("menu");
  expect(screen.getAllByRole("separator")).toHaveLength(1);
  expect(screen.getByRole("menuitem", { name: "Delete" })).toHaveAttribute(
    "data-danger",
    "true",
  );
  await user.keyboard("{ArrowDown}{End}{Enter}");
  expect(selected).toHaveBeenCalledOnce();
});
it("disabled links cannot activate or navigate", async () => {
  const user = userEvent.setup();
  render(
    <ActionMenu
      items={[
        {
          id: "disabled",
          label: "Unavailable",
          href: "#never",
          disabled: true,
        },
      ]}
    />,
  );
  await user.click(screen.getByRole("button", { name: "Open actions menu" }));
  const row = await screen.findByRole("menuitem", { name: "Unavailable" });
  expect(row).toHaveAttribute("aria-disabled", "true");
  expect(row).toHaveAttribute("data-disabled");
  expect(row).not.toHaveAttribute("href");
});
