import { tenantDefaultLogoSrc } from "./tenant-assets";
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
  AvatarSilhouette,
  AvatarFallback,
  AvatarImage,
  Icon,
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
  cn,
} from "@vxture/design-ui";
import type { IconName } from "@vxture/design-ui";

type IdentityBaseProps = {
  name: ReactNode;
  className?: string;
  /** Host-owned detail destination; no destination means noninteractive text. */
  href?: string;
  linkComponent?: ElementType;
  /** Image includes the host/default avatar; icon always uses the DS symbol. */
  markMode?: "image" | "icon";
};
type UserMarkProps = {
  avatarSrc?: string | null;
  online?: boolean;
};
type TenantMarkProps = {
  logoSrc?: string | null;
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
  mode,
  online,
  icon,
  inline,
  tenant,
  compact = false,
}: Readonly<{
  src?: string | null | undefined;
  mode: "image" | "icon";
  online?: boolean | undefined;
  icon: IconName;
  inline: boolean;
  tenant: boolean;
  compact?: boolean;
}>) {
  return (
    <span
      data-slot="identity-mark"
      data-mark-mode={mode}
      aria-hidden="true"
      className={cn(
        "relative shrink-0",
        inline
          ? "block h-[1lh] w-[1lh]"
          : compact
            ? "block size-control-md"
            : "block size-media-sm",
      )}
    >
      <Avatar
        key={src ?? "fallback"}
        className={cn(
          "size-full text-muted-foreground",
          tenant && "rounded-sm",
        )}
      >
        {mode === "image" && src ? <AvatarImage src={src} alt="" /> : null}
        <AvatarFallback
          delay={0}
          className={cn(
            "size-full",
            tenant && "rounded-sm",
            inline ? "bg-transparent" : "text-display-xs leading-none",
          )}
        >
          {mode === "image" && !tenant ? (
            <AvatarSilhouette online={online} />
          ) : mode === "image" && tenant ? (
            <img
              src={tenantDefaultLogoSrc}
              alt=""
              className="size-full object-cover"
            />
          ) : (
            <Icon
              name={icon}
              className={compact ? "size-icon-sm" : "size-full"}
            />
          )}
        </AvatarFallback>
      </Avatar>
    </span>
  );
}

/** Shared name/supporting-copy recipe used by summaries and shell panel headers. */
export function IdentityCopy({
  name,
  secondary,
  nameAside,
  nameTooltip,
  tone = "default",
  titleWrap = false,
}: Readonly<{
  name: ReactNode;
  secondary?: ReactNode;
  nameAside?: ReactNode;
  nameTooltip?: string | undefined;
  tone?: "default" | "muted";
  titleWrap?: boolean;
}>) {
  const asideWithSecondary = Boolean(nameTooltip && secondary != null);
  const aside =
    nameAside == null ? null : <span className="shrink-0">{nameAside}</span>;
  const nameLabel = (
    <span
      data-slot="identity-name"
      tabIndex={nameTooltip ? 0 : undefined}
      title={
        !nameTooltip && (typeof name === "string" || typeof name === "number")
          ? String(name)
          : undefined
      }
      className={cn(
        "min-w-0 flex-1",
        titleWrap ? "whitespace-normal break-words text-balance" : "truncate",
        textRoles.panelTitle,
        tone === "muted" ? "text-muted-foreground" : "text-foreground",
      )}
    >
      {name}
    </span>
  );
  return (
    <span className="flex min-w-0 flex-1 flex-col gap-2xs">
      <span className="flex min-w-0 items-center justify-between gap-sm">
        {nameTooltip ? (
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger render={nameLabel} />
              <TooltipContent>{nameTooltip}</TooltipContent>
            </Tooltip>
          </TooltipProvider>
        ) : (
          nameLabel
        )}
        {asideWithSecondary ? null : aside}
      </span>{" "}
      {secondary != null ? (
        <span
          data-slot="identity-secondary"
          className={cn(
            "flex min-w-0 gap-2xs text-body-small text-muted-foreground",
            asideWithSecondary ? "items-start justify-between" : "flex-col",
          )}
        >
          {secondary}
          {asideWithSecondary ? aside : null}
        </span>
      ) : null}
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
  compact = false,
}: Readonly<
  IdentityBaseProps & {
    secondary?: ReactNode;
    mark: ReactNode;
    inline: boolean;
    kind: "user" | "tenant";
    compact?: boolean;
  }
>) {
  const Root = href ? (linkComponent ?? "a") : "span";
  return (
    <Root
      {...(href ? { href } : {})}
      data-slot={`${kind}-info-${inline ? "inline" : compact ? "compact" : "standalone"}`}
      data-identity-mode={
        inline ? "inline" : compact ? "compact" : "standalone"
      }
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
          <IdentityCopy name={name} secondary={secondary} />
        </>
      )}
    </Root>
  );
}

export function UserIdentity({
  avatarSrc,
  online,
  markMode = "image",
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
          mode={markMode}
          online={online}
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
  markMode = "image",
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
          src={logoSrc || tenantDefaultLogoSrc}
          mode={markMode}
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
  online,
  markMode = "image",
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
          mode={markMode}
          online={online}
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
  markMode = "image",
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
          src={logoSrc || tenantDefaultLogoSrc}
          mode={markMode}
          icon={kind === "personal" ? "user" : "buildings"}
          inline
          tenant
        />
      }
    />
  );
}

/** Approved compact summary: 32px mark, Title default name and Body small copy. */
export function UserIdentityCompact({
  avatarSrc,
  online,
  markMode = "image",
  ...props
}: Readonly<UserIdentityProps>) {
  return (
    <Identity
      {...props}
      inline={false}
      compact
      kind="user"
      mark={
        <IdentityMark
          src={avatarSrc}
          online={online}
          mode={markMode}
          icon="user"
          inline={false}
          compact
          tenant={false}
        />
      }
    />
  );
}

export function TenantIdentityCompact({
  logoSrc,
  kind = "organization",
  markMode = "image",
  ...props
}: Readonly<TenantIdentityProps>) {
  return (
    <Identity
      {...props}
      inline={false}
      compact
      kind="tenant"
      mark={
        <IdentityMark
          src={logoSrc || tenantDefaultLogoSrc}
          mode={markMode}
          icon={kind === "personal" ? "user" : "buildings"}
          inline={false}
          compact
          tenant
        />
      }
    />
  );
}
