import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import {
  TenantIdentity,
  TenantIdentityInline,
  UserIdentity,
  UserIdentityInline,
} from "../src/components/shell/IdentityInfo";

describe("identity presentation modes", () => {
  it("standalone tenant and user share summary structure and supporting information", () => {
    const { container } = render(
      <>
        <TenantIdentity name="Acme" secondary="Organization" />
        <UserIdentity name="Ada" secondary="Designer" />
      </>,
    );
    expect(
      container.querySelectorAll('[data-identity-mode="standalone"]'),
    ).toHaveLength(2);
    expect(screen.getByText("Organization")).toBeInTheDocument();
    expect(screen.getByText("Designer")).toBeInTheDocument();
    expect(
      container.querySelectorAll(
        '[data-slot="identity-name"].text-title-default',
      ),
    ).toHaveLength(2);
    expect(
      container.querySelectorAll('[data-slot="identity-mark"].size-media-sm'),
    ).toHaveLength(2);
  });
  it("detail links include both mark and all text in either mode", () => {
    render(
      <>
        <UserIdentity name="Ada" secondary="Designer" href="/people/ada" />
        <TenantIdentityInline name="Acme" href="/tenants/acme" />
        <UserIdentityInline name="Plain" />
      </>,
    );
    const standalone = screen.getByRole("link", { name: "Ada Designer" });
    expect(standalone).toHaveAttribute("href", "/people/ada");
    expect(
      standalone.querySelector('[data-slot="identity-mark"]'),
    ).not.toBeNull();
    expect(screen.getByRole("link", { name: "Acme" })).toHaveAttribute(
      "href",
      "/tenants/acme",
    );
    expect(
      screen.queryByRole("link", { name: "Plain" }),
    ).not.toBeInTheDocument();
  });
  it("inline user and tenant share inherited typography without fixed-size axes", () => {
    const { container } = render(
      <p>
        Owned by <TenantIdentityInline name="Acme" /> and{" "}
        <UserIdentityInline name="Ada" />.
      </p>,
    );
    const identities = container.querySelectorAll(
      '[data-identity-mode="inline"]',
    );
    expect(identities).toHaveLength(2);
    for (const identity of identities) {
      expect(identity).not.toHaveAttribute("data-size");
      expect(identity).toHaveClass("inline-block", "h-[1lh]");
      expect(
        identity.querySelector('[data-slot="identity-secondary"]'),
      ).toBeNull();
      expect(identity.querySelector('[data-slot="identity-mark"]')).toHaveClass(
        "w-[1lh]",
      );
    }
  });
  it("tenant fallback supports organization and personal kinds", () => {
    const { container, rerender } = render(<TenantIdentity name="Acme" />);
    expect(
      container.querySelector('[data-slot="identity-mark"]'),
    ).not.toBeNull();
    rerender(<TenantIdentityInline name="Personal" kind="personal" />);
    expect(
      container.querySelector('[data-slot="identity-mark"]'),
    ).not.toBeNull();
  });
});

it("image mode uses the canonical user default while icon mode ignores personalized sources", () => {
  const { container, rerender } = render(
    <UserIdentityInline name="Ada" online />,
  );
  expect(
    container.querySelector('[data-slot="avatar-default"]'),
  ).toHaveAttribute("data-presence", "online");
  rerender(
    <UserIdentityInline name="Ada" markMode="icon" avatarSrc="/person.png" />,
  );
  expect(container.querySelector('[data-slot="avatar-default"]')).toBeNull();
  expect(container.querySelector('[data-mark-mode="icon"] svg')).not.toBeNull();
  expect(container.querySelector("img")).toBeNull();
});

it("standalone identity names truncate without losing the full accessible or hover text", () => {
  const fullName =
    "A very long organization name that must fit its available title column";
  const { container } = render(
    <TenantIdentity name={fullName} secondary="Workspace" href="/tenant" />,
  );
  const name = container.querySelector('[data-slot="identity-name"]');
  expect(name).toHaveClass("truncate", "min-w-0", "flex-1");
  expect(name).toHaveAttribute("title", fullName);
  expect(
    screen.getByRole("link", { name: /A very long organization name/ }),
  ).toBeInTheDocument();
});
