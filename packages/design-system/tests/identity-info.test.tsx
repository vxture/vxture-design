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
        <TenantIdentity name="Acme" secondary="Organization" logoFallback="A" />
        <UserIdentity name="Ada" secondary="Designer" avatarFallback="AD" />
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
        Owned by <TenantIdentityInline name="Acme" logoFallback="A" /> and{" "}
        <UserIdentityInline name="Ada" avatarFallback="AD" />.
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
    expect(container.querySelector("svg")).not.toBeNull();
    rerender(<TenantIdentityInline name="Personal" kind="personal" />);
    expect(container.querySelector("svg")).not.toBeNull();
  });
});
