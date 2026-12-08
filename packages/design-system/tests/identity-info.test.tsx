import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import {
  TenantInfoOneline,
  TenantInfoSimple,
  UserInfoOneline,
  UserInfoSimple,
} from "../src/components/shell/IdentityInfo";

const classes = (element: Element) =>
  (element.getAttribute("class") ?? "").split(" ").filter(Boolean);

describe("TenantInfo", () => {
  it("simple renders the name and tenant id as a two-line identity", () => {
    render(<TenantInfoSimple name="Acme" tenantId="T-001" />);

    expect(screen.getByText("Acme")).toBeInTheDocument();
    expect(screen.getByText("T-001")).toBeInTheDocument();
    expect(classes(screen.getByText("T-001"))).toContain("text-label-micro");
  });

  it("oneline inherits body typography without a badge box", () => {
    const { container } = render(<TenantInfoOneline name="Acme" />);
    const root = container.firstElementChild as HTMLElement;

    expect(classes(root)).toEqual(
      expect.arrayContaining(["inline-block", "whitespace-nowrap"]),
    );
    expect(screen.getByText("Acme")).toBeInTheDocument();
  });

  it("oneline sm follows the 20px body line and uses the small identity mark", () => {
    const { container } = render(<TenantInfoOneline name="Acme" size="sm" />);
    const root = container.firstElementChild as HTMLElement;
    const mark = root.firstElementChild as HTMLElement;

    expect(classes(root)).toEqual(
      expect.arrayContaining(["inline-block", "whitespace-nowrap"]),
    );
    expect(classes(mark)).toContain("w-[1lh]");
  });
});

describe("UserInfo", () => {
  it("supports generic supporting text and gives it precedence over legacy phone", () => {
    render(
      <UserInfoSimple name="Ada" secondary="Designer" phone="18000000000" />,
    );
    expect(screen.getByText("Designer")).toBeInTheDocument();
    expect(screen.queryByText("18000000000")).not.toBeInTheDocument();
  });
  it("simple renders the name, phone, and default avatar", () => {
    render(<UserInfoSimple name="Ada" phone="18000000000" />);

    expect(screen.getByText("Ada")).toBeInTheDocument();
    expect(screen.getByText("18000000000")).toBeInTheDocument();
    expect(document.querySelector(".size-media-sm")).toBeInTheDocument();
  });

  it("oneline sm is suitable for inline body content", () => {
    const { container } = render(
      <p>
        Owner: <UserInfoOneline name="Ada" size="sm" />
      </p>,
    );
    const root = container.querySelector(
      "[data-slot=user-info-inline]",
    ) as HTMLElement;
    const mark = root.firstElementChild as HTMLElement;

    expect(root).toBeInTheDocument();
    expect(classes(root)).toEqual(expect.arrayContaining(["inline-block"]));
    expect(classes(mark)).toContain("w-[1lh]");
    expect(screen.queryByText("18000000000")).not.toBeInTheDocument();
  });

  it("accepts a custom fallback without changing the layout contract", () => {
    render(
      <UserInfoOneline
        name="Ada"
        size="sm"
        avatarFallback="A"
        avatarAlt="Ada avatar"
      />,
    );

    expect(
      document.querySelector("[data-slot=user-info-inline] > span"),
    ).toBeInTheDocument();
  });
});

it("inline identities expose host detail links while keeping plain identities noninteractive", () => {
  render(
    <>
      <TenantInfoOneline name="Organization" href="/organizations/current" />
      <UserInfoOneline name="Person" href="/people/current" />
      <UserInfoOneline name="Plain person" />
    </>,
  );
  expect(screen.getByRole("link", { name: "Organization" })).toHaveAttribute(
    "href",
    "/organizations/current",
  );
  expect(screen.getByRole("link", { name: "Person" })).toHaveAttribute(
    "href",
    "/people/current",
  );
  expect(
    screen.queryByRole("link", { name: "Plain person" }),
  ).not.toBeInTheDocument();
  expect(screen.getAllByRole("link")).toHaveLength(2);
});

it("tenant inline references accept the host logo and preserve fallback and link semantics", () => {
  const { container, rerender } = render(
    <TenantInfoOneline
      name="Acme"
      logoSrc="/tenant.svg"
      logoAlt="Acme logo"
      href="/tenant"
    />,
  );
  expect(screen.getByRole("link", { name: "Acme" })).toHaveAttribute(
    "href",
    "/tenant",
  );
  expect(
    container.querySelector('[data-slot="tenant-info-inline"]'),
  ).toBeInTheDocument();
  rerender(<TenantInfoOneline name="Personal" kind="personal" />);
  expect(screen.getByText("Personal")).toBeInTheDocument();
  expect(container.querySelector("svg")).toBeInTheDocument();
});
