/**
 * Two identity recipes: standalone summaries and references embedded in prose.
 * Images/data/destinations belong to the host; this module owns presentation only.
 * @package @vxture/design-system
 * @layer Presentation
 * @category Components - Shell / Identity
 */
import type { ElementType, ReactNode } from "react";
import { interactive, textRoles } from "@vxture/design-ui/styles";
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
  Icon,
  cn,
} from "@vxture/design-ui";
import type { IconName } from "@vxture/design-ui";

type IdentityBaseProps = {
  name: ReactNode;
  className?: string;
  /** Host-owned detail destination; no destination means noninteractive text. */
  href?: string;
  linkComponent?: ElementType;
};
type UserMarkProps = {
  avatarSrc?: string | null;
  avatarFallback?: ReactNode;
};
type TenantMarkProps = {
  logoSrc?: string | null;
  logoFallback?: ReactNode;
  kind?: "organization" | "personal";
};
export interface UserIdentityProps extends IdentityBaseProps, UserMarkProps {
  secondary?: ReactNode;
}
export interface TenantIdentityProps
  extends IdentityBaseProps, TenantMarkProps {
  secondary?: ReactNode;
}
export interface UserIdentityInlineProps
  extends IdentityBaseProps, UserMarkProps {}
export interface TenantIdentityInlineProps
  extends IdentityBaseProps, TenantMarkProps {}

const linkAppearance = `${interactive} rounded-sm no-underline transition-colors hover:bg-accent focus-visible:bg-accent`;
const inlineAppearance =
  "inline-block h-[1lh] overflow-hidden whitespace-nowrap px-xs align-[calc((1em-1lh)/2-0.125em)]";

/** Inline mark geometry follows the surrounding line; the root preserves its baseline. */
function IdentityMark({
  src,
  fallback,
  icon,
  inline,
  tenant,
}: Readonly<{
  src?: string | null | undefined;
  fallback?: ReactNode;
  icon: IconName;
  inline: boolean;
  tenant: boolean;
}>) {
  return (
    <span
      data-slot="identity-mark"
      aria-hidden="true"
      className={cn(
        "relative shrink-0",
        inline ? "block h-[1lh] w-[1lh]" : "block size-media-sm",
      )}
    >
      <Avatar
        key={src ?? "fallback"}
        className={cn(
          "size-full text-muted-foreground",
          tenant && "rounded-sm",
        )}
      >
        {src ? <AvatarImage src={src} alt="" /> : null}
        <AvatarFallback
          delay={0}
          className={cn(
            "size-full",
            tenant && "rounded-sm",
            inline ? "bg-transparent" : "text-display-xs leading-none",
          )}
        >
          {fallback ?? <Icon name={icon} className="size-full" />}
        </AvatarFallback>
      </Avatar>
    </span>
  );
}

function Identity({
  name,
  secondary,
  href,
  linkComponent,
  className,
  mark,
  inline,
  kind,
}: Readonly<
  IdentityBaseProps & {
    secondary?: ReactNode;
    mark: ReactNode;
    inline: boolean;
    kind: "user" | "tenant";
  }
>) {
  const Root = href ? (linkComponent ?? "a") : "span";
  return (
    <Root
      {...(href ? { href } : {})}
      data-slot={`${kind}-info-${inline ? "inline" : "standalone"}`}
      data-identity-mode={inline ? "inline" : "standalone"}
      className={cn(
        inline
          ? inlineAppearance
          : "inline-flex w-fit max-w-full min-w-0 items-center gap-sm",
        href && linkAppearance,
        href && (inline ? "text-primary-text" : "px-xs py-xs"),
        className,
      )}
    >
      {inline ? (
        <span className="inline-flex h-full items-center gap-2xs align-top">
          {mark}
          <span data-slot="identity-name">{name}</span>
        </span>
      ) : (
        <>
          {mark}
          <span className="flex min-w-0 flex-col gap-2xs">
            <span
              data-slot="identity-name"
              className={cn("truncate text-foreground", textRoles.panelTitle)}
            >
              {name}
            </span>{" "}
            {secondary != null ? (
              <span
                data-slot="identity-secondary"
                className="truncate text-body-default text-muted-foreground"
              >
                {secondary}
              </span>
            ) : null}
          </span>
        </>
      )}
    </Root>
  );
}

export function UserIdentity({
  avatarSrc,
  avatarFallback,
  ...props
}: Readonly<UserIdentityProps>) {
  return (
    <Identity
      {...props}
      inline={false}
      kind="user"
      mark={
        <IdentityMark
          src={avatarSrc}
          fallback={avatarFallback}
          icon="user"
          inline={false}
          tenant={false}
        />
      }
    />
  );
}
export function TenantIdentity({
  logoSrc,
  logoFallback,
  kind = "organization",
  ...props
}: Readonly<TenantIdentityProps>) {
  return (
    <Identity
      {...props}
      inline={false}
      kind="tenant"
      mark={
        <IdentityMark
          src={logoSrc}
          fallback={logoFallback}
          icon={kind === "personal" ? "user" : "buildings"}
          inline={false}
          tenant
        />
      }
    />
  );
}
export function UserIdentityInline({
  avatarSrc,
  avatarFallback,
  ...props
}: Readonly<UserIdentityInlineProps>) {
  return (
    <Identity
      {...props}
      inline
      kind="user"
      mark={
        <IdentityMark
          src={avatarSrc}
          fallback={avatarFallback}
          icon="user"
          inline
          tenant={false}
        />
      }
    />
  );
}
export function TenantIdentityInline({
  logoSrc,
  logoFallback,
  kind = "organization",
  ...props
}: Readonly<TenantIdentityInlineProps>) {
  return (
    <Identity
      {...props}
      inline
      kind="tenant"
      mark={
        <IdentityMark
          src={logoSrc}
          fallback={logoFallback}
          icon={kind === "personal" ? "user" : "buildings"}
          inline
          tenant
        />
      }
    />
  );
}
