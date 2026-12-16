import { render, screen, cleanup } from "@testing-library/react";
import { afterEach, expect, it } from "vitest";
import { HeroBanner } from "../src/components/composite/structure/HeroBanner";
import { StageProgress } from "../src/components/composite/data/StageProgress";
import { WorkCard } from "../src/components/composite/data/WorkCard";
afterEach(cleanup);

it("keeps one semantic hero heading and hides decorative artwork from assistive technology", () => {
  const { container } = render(
    <HeroBanner
      title="Today"
      eyebrow="Workspace"
      period="Y2026"
      illustration={<svg />}
    />,
  );
  const title = screen.getByRole("heading", { level: 1, name: "Today" });
  expect(container.querySelector("header")).toHaveAttribute(
    "aria-labelledby",
    title.id,
  );
  expect(container.querySelector(".vx-hero-banner-art")).toHaveAttribute(
    "aria-hidden",
    "true",
  );
});
it.each([
  [130, "100"],
  [-20, "0"],
  [Number.NaN, "0"],
])("bounds reported completion %s to %s", (percent, expected) => {
  render(
    <StageProgress
      label="Progress"
      percent={percent as number}
      stages={[{ id: "one", label: "Review", state: "current" }]}
    />,
  );
  expect(screen.getByRole("progressbar", { name: "Progress" })).toHaveAttribute(
    "aria-valuenow",
    expected as string,
  );
  expect(screen.getByText("Review")).toHaveAttribute("aria-current", "step");
});
it("renders no fabricated open action for a display-only task", () => {
  render(
    <WorkCard
      title="Task"
      category="Planning"
      status={{ label: "Done", tone: "success" }}
      updatedAt="2026-12-11T00:00:00Z"
      updatedLabel="Today"
      openLabel="Open"
    />,
  );
  expect(
    screen.getByRole("heading", { level: 3, name: "Task" }),
  ).toBeInTheDocument();
  expect(screen.queryByRole("link")).not.toBeInTheDocument();
});
