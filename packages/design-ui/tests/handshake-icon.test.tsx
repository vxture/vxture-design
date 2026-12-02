import { render } from "@testing-library/react";
import { HandshakeIcon } from "@phosphor-icons/react";
import { expect, it } from "vitest";
import { Icon } from "../src/icons/Icon";
import { iconDictionary } from "../src/icons/iconDictionary";

it("renders the public handshake name as the matching glyph instead of a placeholder", () => {
  expect(iconDictionary).toContain("handshake");
  const { container } = render(
    <>
      <Icon name="handshake" size="sm" />
      <HandshakeIcon size={16} weight="regular" />
    </>,
  );
  const icons = container.querySelectorAll("svg");
  expect(icons).toHaveLength(2);
  expect(icons[0]).toHaveAttribute("width", "16");
  expect(icons[0]).toHaveAttribute("aria-hidden", "true");
  expect(icons[0]?.innerHTML).toBe(icons[1]?.innerHTML);
});
