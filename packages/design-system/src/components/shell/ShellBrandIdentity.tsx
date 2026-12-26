import { HeaderSuperscript } from "./HeaderSuperscript";
import { HeaderBrandMark, HeaderBrandWordmark } from "./HeaderBrandVisuals";
import { platformBrandMarkSrc } from "./platform-brand-assets";

export type ShellBrandRecipe = "public" | "application";

/** Platform identity is owned by DS, never by individual product configuration. */
export function ShellPlatformBrand({
  recipe = "application",
}: { readonly recipe?: ShellBrandRecipe } = {}) {
  return (
    <a
      data-brand-recipe={recipe}
      className="vx-identity-brand vx-identity-platform"
      href="https://ruyin.work"
      aria-label="Ruyin"
    >
      <HeaderBrandMark src={platformBrandMarkSrc} />
      <HeaderBrandWordmark>Ruyin</HeaderBrandWordmark>
    </a>
  );
}

export interface ShellProductBrandProps {
  readonly label: string;
  readonly logoSrc: string;
  readonly href: string;
  readonly tag?: string;
  /** Optional tier label beside the wordmark, outside the home link. */
  readonly tier?: string;
  readonly tierTone?: "brand" | "neutral";
  readonly recipe?: ShellBrandRecipe;
}

function hasControlCharacter(value: string): boolean {
  return Array.from(value).some((character) => character.charCodeAt(0) < 32);
}

function safeHref(value: string): string {
  if (
    !value ||
    value !== value.trim() ||
    /[\s\\]/.test(value) ||
    hasControlCharacter(value) ||
    value.includes(String.fromCharCode(127))
  )
    throw new Error("Invalid product brand destination");
  if (value.startsWith("/") && !value.startsWith("//")) return value;
  const url = new URL(value);
  if (url.protocol !== "https:" || url.username || url.password)
    throw new Error("Invalid product brand destination");
  return value;
}

/** Product supplies identity data only. Geometry, color and typography stay in DS. */
export function ShellProductBrand({
  label,
  logoSrc,
  href,
  tag,
  tier,
  tierTone = "brand",
  recipe = "application",
}: ShellProductBrandProps) {
  if (
    !label?.trim() ||
    !logoSrc ||
    logoSrc.includes("\\") ||
    hasControlCharacter(logoSrc)
  )
    throw new Error("Invalid product brand identity");
  const image = new URL(logoSrc, "https://product.invalid");
  if (
    !["https:", "data:"].includes(image.protocol) ||
    image.username ||
    image.password ||
    (image.protocol === "data:" &&
      !/^data:image\/(?:svg\+xml|png|webp);/.test(logoSrc))
  )
    throw new Error("Invalid product brand image");
  const brand = (
    <a
      data-brand-recipe={recipe}
      className="vx-identity-brand vx-identity-product"
      href={safeHref(href)}
      title={label}
    >
      <HeaderBrandMark src={logoSrc} />
      <HeaderBrandWordmark className="min-w-0 truncate">
        {label}
      </HeaderBrandWordmark>
      {tag && <span className="vx-brand-local-name">{tag}</span>}
    </a>
  );
  return tier ? (
    <span className="inline-flex min-w-0 items-center gap-xs">
      {brand}
      <HeaderSuperscript tone={tierTone}>{tier}</HeaderSuperscript>
    </span>
  ) : (
    brand
  );
}

export interface ShellBrandIdentityProps {
  readonly product: Omit<ShellProductBrandProps, "recipe">;
  readonly recipe?: ShellBrandRecipe;
}

/** One platform/product lockup. Public and application placements share the same DS wordmark. */
export function ShellBrandIdentity({
  product,
  recipe = "application",
}: ShellBrandIdentityProps) {
  return (
    <div className="vx-brand-identity">
      <ShellPlatformBrand recipe={recipe} />
      <span className="vx-identity-divider" aria-hidden="true" />
      <ShellProductBrand {...product} recipe={recipe} />
    </div>
  );
}
