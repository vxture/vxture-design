/**
 * avatar.tsx - Avatar 组件
 * @package @vxture/design-ui
 *
 * @copyright Vxture Team
 * @layer Presentation
 * @category Components - Display
 */

import * as React from "react";
import { Avatar as AvatarPrimitive } from "@base-ui/react/avatar";
import type { DSBaseProps } from "../../../utils/base-ui";
import { defaultAvatarArtwork } from "./default-avatar.generated";
import { cn } from "../../../utils/cn";

export interface AvatarProps extends DSBaseProps<
  React.ComponentPropsWithoutRef<typeof AvatarPrimitive.Root>
> {}

export interface AvatarImageProps extends DSBaseProps<
  React.ComponentPropsWithoutRef<typeof AvatarPrimitive.Image>
> {}

export interface AvatarFallbackProps extends DSBaseProps<
  React.ComponentPropsWithoutRef<typeof AvatarPrimitive.Fallback>
> {}

const Avatar = React.forwardRef<HTMLSpanElement, AvatarProps>(function Avatar(
  { className, ...props },
  ref,
) {
  return (
    <AvatarPrimitive.Root
      ref={ref}
      className={cn(
        "relative flex size-media-xs shrink-0 overflow-hidden rounded-full p-0",
        className,
      )}
      {...props}
    />
  );
});

const AvatarImage = React.forwardRef<HTMLImageElement, AvatarImageProps>(
  function AvatarImage({ className, ...props }, ref) {
    return (
      <AvatarPrimitive.Image
        ref={ref}
        className={cn("aspect-square h-full w-full object-cover", className)}
        {...props}
      />
    );
  },
);

const AvatarFallback = React.forwardRef<HTMLSpanElement, AvatarFallbackProps>(
  function AvatarFallback({ className, children, ...props }, ref) {
    return (
      <AvatarPrimitive.Fallback
        ref={ref}
        role={props["aria-label"] ? "img" : undefined}
        className={cn(
          "flex h-full w-full items-center justify-center rounded-full bg-transparent",
          className,
        )}
        {...props}
      >
        {children ?? <AvatarSilhouette />}
      </AvatarPrimitive.Fallback>
    );
  },
);

/** Canonical user artwork; online/offline colors are semantic, not hardcoded. */
export interface AvatarSilhouetteProps extends React.SVGProps<SVGSVGElement> {
  online?: boolean | undefined;
  /** Optional DS palette; presence selects brand/neutral when omitted. */
  tone?: "neutral" | "brand" | "info" | "success" | "warning" | "danger";
}
const AvatarSilhouette = React.forwardRef<SVGSVGElement, AvatarSilhouetteProps>(
  function AvatarSilhouette(
    { className, online = false, tone, ...props },
    ref,
  ) {
    return (
      <svg
        ref={ref}
        viewBox={defaultAvatarArtwork.viewBox}
        fill="currentColor"
        stroke="none"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
        focusable="false"
        data-slot="avatar-default"
        data-presence={online ? "online" : "offline"}
        data-tone={tone ?? (online ? "brand" : "neutral")}
        className={cn("size-full", className)}
        {...props}
      >
        {defaultAvatarArtwork.circles.map((circle, index) => (
          <circle key={index} {...circle} />
        ))}
        {defaultAvatarArtwork.rectangles.map((rectangle, index) => (
          <rect key={index} {...rectangle} />
        ))}
      </svg>
    );
  },
);

export interface UserAvatarProps extends AvatarProps {
  /** Versioned picture URL (IdP `picture` claim); null/undefined → default silhouette. */
  src?: string | null;
  /** Only host-confirmed presence sets online; default is neutral/offline. */
  online?: boolean | undefined;
  /** Accessible label / image alt (e.g. the user's name). */
  alt?: string;
  tone?: AvatarSilhouetteProps["tone"];
}

/**
 * Drop-in user avatar: renders the custom `picture` when present, else the inline
 * default silhouette (colored by the host's text color). Mirrors the design's
 * `picture ? <img> : <DefaultAvatar/>` rule so RPs never render an empty <img>.
 */
const UserAvatar = React.forwardRef<HTMLSpanElement, UserAvatarProps>(
  function UserAvatar(
    { src, alt, online = false, tone, className, ...props },
    ref,
  ) {
    return (
      // key on src forces a remount when the avatar changes/clears — Base UI Avatar
      // otherwise keeps a stale "loaded" status after the image unmounts, which
      // would suppress the fallback silhouette when src goes from a URL to null.
      <Avatar
        key={src ?? "__default__"}
        ref={ref}
        className={cn("text-muted-foreground", className)}
        {...props}
      >
        {src ? <AvatarImage src={src} alt={alt ?? ""} /> : null}
        <AvatarFallback delay={0} aria-label={alt ?? "User avatar"}>
          <AvatarSilhouette online={online} {...(tone ? { tone } : {})} />
        </AvatarFallback>
      </Avatar>
    );
  },
);

Avatar.displayName = "Avatar";
AvatarImage.displayName = "AvatarImage";
AvatarFallback.displayName = "AvatarFallback";
AvatarSilhouette.displayName = "AvatarSilhouette";
UserAvatar.displayName = "UserAvatar";

export { Avatar, AvatarImage, AvatarFallback, AvatarSilhouette, UserAvatar };
