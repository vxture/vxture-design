import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, it, vi } from "vitest";
import { ShellLauncher } from "../src/components/shell/ShellLauncher";
import {
  ShellResourceMenu,
  ShellPanelPage,
} from "../src/components/shell/ShellPanel";

it("leaves controlled visibility to the host while still reporting user dismissal", async () => {
  const user = userEvent.setup(),
    change = vi.fn();
  const tree = (open: boolean) => (
    <ShellLauncher
      open={open}
      onOpenChange={change}
      buttonLabel="Sections"
      panelLabel="Catalog"
      items={[{ key: "home", label: "Home", icon: "home" }]}
    />
  );
  const { rerender } = render(tree(true));
  expect(screen.getByRole("dialog", { name: "Catalog" })).toBeInTheDocument();
  await user.keyboard("{Escape}");
  expect(change).toHaveBeenCalledWith(false);
  expect(screen.getByRole("dialog", { name: "Catalog" })).toBeInTheDocument();
  rerender(tree(false));
  await waitFor(() => expect(screen.queryByRole("dialog")).toBeNull());
});

it("reuses the resource panel anchor for an inline subpage with keyboard return", () => {
  const back = vi.fn();
  render(
    <ShellResourceMenu
      open
      trigger={{ label: "Scope", ariaLabel: "Current scope" }}
      header={{ title: "Organization" }}
      resources={[]}
      panelPage={
        <ShellPanelPage title="Choose scope" backLabel="Back" onBack={back}>
          <p>Available workspaces</p>
        </ShellPanelPage>
      }
    />,
  );
  expect(screen.getAllByRole("dialog")).toHaveLength(1);
  expect(screen.getByRole("button", { name: "Back" })).toHaveFocus();
  expect(
    screen.getByRole("heading", { name: "Choose scope" }),
  ).toBeInTheDocument();
  expect(screen.queryByText("Organization")).toBeNull();
});
