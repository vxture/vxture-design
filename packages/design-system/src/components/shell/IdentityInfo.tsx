/**
 * IdentityInfo.tsx - 可嵌入列表、下拉选择与正文的租户/用户身份摘要。
 * @package @vxture/design-system
 * @layer Presentation
 * @category Components - Shell / Identity
 *
 * 这四个组件对应 05 · Component Groups 的 TenantInfo/UserInfo simple 与
 * oneline 语法。它们只表达身份的排版，不携带选择、导航或业务状态。
 */

import type { ElementType, ReactNode } from "react";
import { interactive } from "@vxture/design-ui/styles";
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
  Icon,
  UserAvatar,
  cn,
} from "@vxture/design-ui";
import type { IconName } from "@vxture/design-ui";

type IdentityInfoBaseProps = {
  className?: string | undefined;
};

type InlineIdentityLinkProps = {
  /** Detail destination belongs to the host; omission renders ordinary inline text. */
  href?: string;
  linkComponent?: ElementType;
};

const inlineIdentity =
  "inline-block h-[1lh] overflow-hidden whitespace-nowrap align-[calc((1em-1lh)/2-0.125em)]";
const inlineIdentityLink = `${interactive} transition-colors px-xs rounded-sm text-primary-text no-underline hover:bg-accent hover:text-primary-text focus-visible:bg-accent`;

export interface TenantInfoSimpleProps extends IdentityInfoBaseProps {
  name: ReactNode;
  tenantId?: ReactNode | undefined;
  icon?: IconName | undefined;
}

export interface TenantInfoOnelineProps
  extends IdentityInfoBaseProps, InlineIdentityLinkProps {
  name: ReactNode;
  logoSrc?: string | null;
  logoAlt?: string;
  logoFallback?: ReactNode;
  kind?: "organization" | "personal";
  icon?: IconName | undefined;
  /** Compatibility size values; inline identities always inherit surrounding typography. */
  size?: "sm" | "md" | undefined;
}

export interface UserInfoSimpleProps extends IdentityInfoBaseProps {
  name: ReactNode;
  secondary?: ReactNode | undefined;
  /** @deprecated Use secondary for role, job title, phone or other supporting text. */
  phone?: ReactNode | undefined;
  avatarSrc?: string | null | undefined;
  avatarAlt?: string | undefined;
  avatarFallback?: ReactNode | undefined;
}

export interface UserInfoOnelineProps
  extends IdentityInfoBaseProps, InlineIdentityLinkProps {
  name: ReactNode;
  avatarSrc?: string | null | undefined;
  avatarAlt?: string | undefined;
  avatarFallback?: ReactNode | undefined;
  /** All variants inherit the surrounding text line height; md is a compatibility alias. */
  size?: "sm" | "default" | "md" | undefined;
}

const onelineSize = {
  sm: {
    root: "min-h-badge-sm gap-2xs px-2xs",
    identity: "size-icon-sm",
  },
  md: {
    root: "h-badge-md gap-xs px-xs",
    identity: "size-icon-lg",
  },
} as const;

/** The mark fills the one-line click target; baseline adjustment belongs to the root. */
function InlineIdentityMark({ children }: { children: ReactNode }) {
  return (
    <span
      className="relative inline-block h-[1lh] w-[1lh] align-top"
      aria-hidden="true"
    >
      <span className="absolute inset-0 size-full">{children}</span>
    </span>
  );
}

function IdentityCopy({
  name,
  secondary,
  className,
}: Readonly<{
  name: ReactNode;
  secondary?: ReactNode | undefined;
  className?: string | undefined;
}>) {
  return (
    <span className={cn("flex min-w-0 flex-col gap-0", className)}>
      <span className="truncate text-label-lg">{name}</span>
      {secondary !== undefined && secondary !== null ? (
        <span className="truncate text-label-micro font-normal text-muted-foreground">
          {secondary}
        </span>
      ) : null}
    </span>
  );
}

function TenantMark({
  icon,
  size,
}: Readonly<{ icon: IconName; size: "sm" | "md" }>) {
  return (
    <span
      className={cn(
        "inline-grid shrink-0 place-items-center text-muted-foreground",
        onelineSize[size].identity,
      )}
      aria-hidden="true"
    >
      <Icon name={icon} size={size === "sm" ? "sm" : "lg"} />
    </span>
  );
}

function UserMark({
  src,
  alt,
  fallback,
  size,
}: Readonly<{
  src?: string | null | undefined;
  alt?: string | undefined;
  fallback?: ReactNode | undefined;
  size: "sm" | "md" | "inline" | "compact";
}>) {
  if (size === "inline") {
    return (
      <Avatar
        key={src ?? "__inline__"}
        className="block size-full text-muted-foreground"
      >
        {src ? <AvatarImage src={src} alt="" /> : null}
        <AvatarFallback delay={0} aria-hidden="true" className="bg-transparent">
          {fallback == null ? (
            <Icon name="user" className="size-full" />
          ) : (
            <span className="flex size-full items-center justify-center leading-none">
              {fallback}
            </span>
          )}
        </AvatarFallback>
      </Avatar>
    );
  }
  if (fallback === undefined || fallback === null) {
    return (
      <UserAvatar
        className={cn(
          "shrink-0",
          size === "compact" ? "size-media-sm" : onelineSize[size].identity,
        )}
        {...(src !== undefined ? { src } : {})}
        {...(alt !== undefined ? { alt } : {})}
      />
    );
  }

  return (
    <Avatar
      key={src ?? "__default__"}
      className={cn(
        "shrink-0",
        size === "compact" ? "size-media-sm" : onelineSize[size].identity,
      )}
    >
      {src ? <AvatarImage src={src} alt={alt ?? ""} /> : null}
      <AvatarFallback delay={0} role="img" aria-label={alt ?? "User avatar"}>
        <span className="text-title-default leading-none">{fallback}</span>
      </AvatarFallback>
    </Avatar>
  );
}

/** 两行租户摘要：24px 标识 + 名称 + 10px 租户 ID。 */
export function TenantInfoSimple({
  name,
  tenantId,
  icon = "buildings",
  className,
}: Readonly<TenantInfoSimpleProps>) {
  return (
    <span className={cn("flex min-w-0 items-center gap-xs px-xs", className)}>
      <TenantMark icon={icon} size="md" />
      <IdentityCopy name={name} secondary={tenantId} />
    </span>
  );
}

/** 单行租户摘要；sm 档默认与正文 20px 行高对齐，放大字体时随文字增长。 */
export function TenantInfoOneline({
  name,
  icon,
  logoSrc,
  logoAlt,
  logoFallback,
  kind = "organization",
  size = "md",
  className,
  href,
  linkComponent,
}: Readonly<TenantInfoOnelineProps>) {
  const Root = href ? (linkComponent ?? "a") : "span";
  return (
    <Root
      {...(href ? { href } : {})}
      data-slot="tenant-info-inline"
      data-size={size}
      className={cn(inlineIdentity, href && inlineIdentityLink, className)}
    >
      <InlineIdentityMark>
        <Avatar
          key={logoSrc ?? "__tenant__"}
          className="block size-full rounded-sm"
        >
          {logoSrc ? <AvatarImage src={logoSrc} alt={logoAlt ?? ""} /> : null}
          <AvatarFallback
            delay={0}
            className="size-full rounded-sm bg-transparent"
          >
            {logoFallback ?? (
              <Icon
                name={icon ?? (kind === "personal" ? "user" : "buildings")}
                className="size-full text-muted-foreground"
                aria-hidden="true"
              />
            )}
          </AvatarFallback>
        </Avatar>
      </InlineIdentityMark>{" "}
      <span>{name}</span>
    </Root>
  );
}

/** Compact identity: 48px avatar, name and optional supporting text; no panel chrome. */
export function UserInfoSimple({
  name,
  phone,
  secondary,
  avatarSrc,
  avatarAlt,
  avatarFallback,
  className,
}: Readonly<UserInfoSimpleProps>) {
  return (
    <span
      data-slot="user-info-compact"
      className={cn(
        "inline-flex max-w-full min-w-0 items-center gap-sm",
        className,
      )}
    >
      <UserMark
        src={avatarSrc}
        alt={avatarAlt ?? (typeof name === "string" ? name : undefined)}
        fallback={avatarFallback}
        size="compact"
      />
      <span className="flex min-w-0 flex-col">
        <span className="truncate text-title-lg">{name}</span>
        {(secondary ?? phone) != null ? (
          <span className="truncate text-body-default text-muted-foreground">
            {secondary ?? phone}
          </span>
        ) : null}
      </span>
    </span>
  );
}

/** Inline identity inherits the host typography; avatar and row both equal one line height. */
export function UserInfoOneline({
  name,
  avatarSrc,
  avatarAlt,
  avatarFallback,
  size = "default",
  className,
  href,
  linkComponent,
}: Readonly<UserInfoOnelineProps>) {
  const Root = href ? (linkComponent ?? "a") : "span";
  return (
    <Root
      {...(href ? { href } : {})}
      data-slot="user-info-inline"
      data-size={size}
      className={cn(inlineIdentity, href && inlineIdentityLink, className)}
    >
      <InlineIdentityMark>
        <UserMark
          src={avatarSrc}
          alt={avatarAlt ?? (typeof name === "string" ? name : undefined)}
          fallback={avatarFallback}
          size="inline"
        />
      </InlineIdentityMark>{" "}
      <span>{name}</span>
    </Root>
  );
}
