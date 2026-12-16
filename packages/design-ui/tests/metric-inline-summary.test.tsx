import { render, screen, cleanup } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, expect, it, vi } from "vitest";
import { MetricSummary } from "../src/components/composite/data/MetricSummary";
import { ViewHeader } from "../src/components/composite/structure/ViewHeader";
afterEach(cleanup);

it("uses real navigation and keyboard-operable filtering without nesting controls", async () => {
  const activate = vi.fn(),
    user = userEvent.setup();
  const { container } = render(
    <MetricSummary
      aria-label="Progress"
      items={[
        { id: "all", label: "Total", value: 7, unit: "items", href: "/all" },
        {
          id: "running",
          label: "Running",
          value: 6,
          onActivate: activate,
          active: true,
        },
      ]}
    />,
  );
  expect(screen.getByRole("link", { name: "Total 7 items" })).toHaveAttribute(
    "href",
    "/all",
  );
  await user.tab();
  await user.tab();
  await user.keyboard("{Enter}");
  expect(activate).toHaveBeenCalledTimes(1);
  expect(screen.getByRole("button")).toHaveAttribute("aria-pressed", "true");
  expect(container.querySelector("a button, button a")).toBeNull();
});
it("keeps zero actionable and unknown, disabled and static readings out of the tab order", () => {
  render(
    <MetricSummary
      aria-label="Progress"
      items={[
        { id: "zero", label: "Done", value: 0, href: "/done" },
        { id: "missing", label: "Missing", value: null, href: "/missing" },
        {
          id: "disabled",
          label: "Unavailable",
          value: 8,
          disabled: true,
          onActivate: vi.fn(),
        },
        { id: "static", label: "Total", value: 9 },
      ]}
    />,
  );
  expect(screen.getAllByRole("link")).toHaveLength(1);
  expect(screen.getByRole("link")).toHaveAccessibleName("Done 0");
  expect(screen.queryByRole("button")).toBeNull();
  expect(screen.getByText("\u2014")).toBeInTheDocument();
});
it("fits a view-header paragraph and provides one label target with external icon", () => {
  const { container } = render(
    <ViewHeader
      title="Planning"
      description={
        <MetricSummary
          aria-label="Progress"
          items={[
            {
              id: "all",
              label: "Total",
              value: 7,
              href: "/all",
              target: "label",
              icon: "folder",
              active: true,
            },
          ]}
        />
      }
    />,
  );
  expect(
    container.querySelector('p [data-slot="metric-summary"]'),
  ).not.toBeNull();
  expect(container.querySelector("p div, p p, p ul, p dl")).toBeNull();
  expect(screen.getByRole("link")).toHaveTextContent("Total");
  expect(screen.getByRole("link")).toHaveAttribute("aria-current", "true");
  expect(container.querySelector("svg")).toHaveAttribute("aria-hidden", "true");
});

it("preserves an accessible per-metric explanation without replacing its navigation target", async () => {
  const user = userEvent.setup();
  render(
    <MetricSummary
      aria-label="Progress"
      items={[
        {
          id: "active",
          label: "Active",
          value: 6,
          href: "/active",
          hint: "Counts published strategies currently in execution.",
        },
      ]}
    />,
  );
  const link = screen.getByRole("link", { name: "Active 6" });
  await user.hover(link);
  expect(await screen.findByRole("tooltip")).toHaveTextContent(
    "Counts published strategies currently in execution.",
  );
  expect(link).toHaveAttribute("href", "/active");
  expect(link).toHaveAttribute("aria-describedby");
});
