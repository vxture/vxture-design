"use client";

import { useEffect, useState } from "react";
import { cn } from "@vxture/design-ui";
import { agentStaticSrc, agentAnimatedSrc } from "./agent-assets";

export type AgentAvatarSize = "sm" | "md" | "lg" | "xl";
export interface AgentAvatarProps {
  size?: AgentAvatarSize;
  /** Explicit visual state; header stays animated independently of task state. */
  state?:
    "header" | "working" | "completed" | "paused" | "cancelled" | "failed";
  /** Legacy task-running flag. */
  running?: boolean;
  staticSrc?: string | undefined;
  animatedSrc?: string | undefined;
  alt?: string;
  className?: string;
}

const sizes = { sm: 16, md: 20, lg: 24, xl: 32 } as const;
const sizeClasses = {
  sm: "size-icon-sm",
  md: "size-icon-md",
  lg: "size-icon-lg",
  xl: "size-icon-xl",
} as const;

/** Shared agent identity, static by default and safe during SSR and reduced motion. */
export function AgentAvatar({
  size = "xl",
  running = false,
  state,
  staticSrc = agentStaticSrc,
  animatedSrc = agentAnimatedSrc,
  alt = "",
  className,
}: AgentAvatarProps) {
  const [motionAllowed, setMotionAllowed] = useState(false);
  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setMotionAllowed(!preference.matches);
    update();
    preference.addEventListener("change", update);
    return () => preference.removeEventListener("change", update);
  }, []);
  const wantsMotion = state
    ? state === "header" || state === "working"
    : running;
  const animated = wantsMotion && motionAllowed && Boolean(animatedSrc);
  return (
    <img
      src={animated && animatedSrc ? animatedSrc : staticSrc}
      alt={alt}
      aria-hidden={alt ? undefined : true}
      width={sizes[size]}
      height={sizes[size]}
      draggable={false}
      data-agent-state={state ?? (running ? "working" : "completed")}
      data-agent-motion={animated ? "animated" : "static"}
      className={cn(
        "inline-block shrink-0 object-contain",
        sizeClasses[size],
        className,
      )}
    />
  );
}

/** Shared personalized AI-avatar source for image-based identity components. */
export {
  agentStaticSrc as agentAvatarSrc,
  agentStaticSrc,
  agentAnimatedSrc,
} from "./agent-assets";
