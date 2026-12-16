import { render, screen, fireEvent } from "@testing-library/react";
import { expect, it, vi } from "vitest";
import { MetricGrid } from "../src/components/composite/data/MetricGrid";

it("summary metrics have units and drill-in semantics, and hide stale values and actions while loading", () => {
  const items = [
    {
      id: "revenue",
      label: "Revenue",
      value: 182,
      unit: "CNY",
      description: "Confirmed",
      action: <a href="/revenue">View revenue</a>,
    },
  ];
  const { container, rerender } = render(
    <MetricGrid layout="summary" items={items} />,
  );
  expect(container.querySelector("[data-layout=summary]")).toBeInTheDocument();
  expect(screen.getByText("182").tagName).toBe("SPAN");
  expect(screen.getByText("CNY")).toBeInTheDocument();
  expect(screen.getByRole("link", { name: "View revenue" })).toHaveAttribute(
    "href",
    "/revenue",
  );
  expect(screen.queryByRole("heading")).not.toBeInTheDocument();
  rerender(<MetricGrid layout="summary" items={items} loading />);
  expect(screen.queryByText("182")).not.toBeInTheDocument();
  expect(screen.queryByText("CNY")).not.toBeInTheDocument();
  expect(screen.queryByRole("link")).not.toBeInTheDocument();
  expect(screen.getByText("\u2014")).toBeInTheDocument();
});

it.each(["label", "value"] as const)(
  "uses the %s as the sole text drill-in and clears it while loading",
  (linkTarget) => {
    const click = vi.fn((e) => e.preventDefault());
    const items = [
      {
        id: "revenue",
        label: "Revenue",
        value: 182,
        unit: "CNY",
        href: "/revenue",
        linkTarget,
        onLinkClick: click,
      },
    ];
    const { container, rerender } = render(
      <MetricGrid layout="strip" title="Overview" items={items} />,
    );
    const link = screen.getByRole("link", { name: "Revenue" });
    expect(link).toHaveAttribute("href", "/revenue");
    expect(screen.getAllByRole("link")).toHaveLength(1);
    expect(link).toHaveClass("hover:no-underline", "focus-visible:ring-3");
    expect(container.querySelector("svg")).toBeNull();
    expect(link.textContent).toBe(
      linkTarget === "label" ? "Revenue" : "182CNY",
    );
    fireEvent.click(link);
    expect(click).toHaveBeenCalledTimes(1);
    rerender(<MetricGrid layout="strip" items={items} loading />);
    expect(screen.queryByRole("link")).not.toBeInTheDocument();
    expect(screen.queryByText("182")).not.toBeInTheDocument();
  },
);

it.each([3, 4] as const)(
  "strip shares one surface for %s equal readouts and keeps actions inside each cell",
  (count) => {
    const { container } = render(
      <MetricGrid
        layout="strip"
        title="Work overview"
        description="Current workspace"
        columns={count}
        items={Array.from({ length: count }, (_, i) => ({
          id: String(i),
          label: "Metric " + i,
          value: i,
          unit: "items",
          action: <a href={"/metric/" + i}>View {i}</a>,
        }))}
      />,
    );
    expect(container.querySelectorAll("[data-slot=metric-strip]")).toHaveLength(
      1,
    );
    expect(container.querySelectorAll("[data-layout=strip]")).toHaveLength(
      count,
    );
    expect(
      screen.getByRole("heading", { name: "Work overview" }),
    ).toBeInTheDocument();
    expect(
      container.querySelector("[data-slot=metric-strip]")?.lastElementChild,
    ).toHaveClass("sm:grid-cols-" + count);
    expect(
      container.querySelector("[data-slot=metric-strip]"),
    ).not.toHaveAttribute("style");
    expect(screen.getAllByRole("link")).toHaveLength(count);
    expect(container.querySelector("[data-slot=metric-strip]")).toHaveClass(
      "border-y",
    );
  },
);
