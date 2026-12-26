/**
 * Shared introductory surface, extracted from the template and workspace home.
 * Copy, actions and product illustrations are supplied by the consumer.
 * @package @vxture/design-ui
 * @layer Presentation
 * @category Components - Structure
 */
import * as React from "react";
import { Icon, type IconName } from "../../../icons";
import { cn } from "../../../utils/cn";

export interface HeroBannerProps {
  readonly title: React.ReactNode;
  readonly eyebrow?: React.ReactNode;
  readonly period?: React.ReactNode;
  readonly description?: React.ReactNode;
  readonly actions?: React.ReactNode;
  readonly illustration?: React.ReactNode;
  readonly icon?: IconName;
  /** Compact workspace introduction or a prominent feature banner. */
  readonly variant?: "compact" | "feature";
  readonly className?: string;
}

export function HeroBanner({
  title,
  eyebrow,
  period,
  description,
  actions,
  illustration,
  icon = "sparkles",
  variant = "feature",
  className,
}: HeroBannerProps) {
  const id = React.useId();
  return (
    <header
      data-slot="hero-banner"
      data-variant={variant}
      aria-labelledby={id}
      className={cn("vx-hero-banner", className)}
    >
      {(eyebrow || period) && (
        <div
          className={cn(
            "vx-hero-banner-meta flex min-w-0 flex-wrap items-center justify-between gap-sm",
            variant === "compact"
              ? "text-body-small text-muted-foreground"
              : "text-body-default text-muted-foreground",
          )}
        >
          {eyebrow && (
            <span
              data-slot="hero-banner-eyebrow"
              className="inline-flex min-w-0 items-center gap-xs font-medium text-primary-text"
            >
              <Icon name={icon} size="sm" aria-hidden="true" />
              {eyebrow}
            </span>
          )}
          {period && (
            <span className="text-body-small text-muted-foreground">
              {period}
            </span>
          )}
        </div>
      )}
      <div className="vx-hero-banner-copy flex min-w-0 flex-col gap-md">
        <h1
          id={id}
          className={cn(
            "vx-hero-banner-title text-foreground",
            variant === "compact" ? "text-heading-xl" : "text-display-default",
          )}
        >
          {title}
        </h1>
        {description && (
          <p
            className={cn(
              "text-muted-foreground",
              variant === "compact" ? "text-body-default" : "text-body-large",
            )}
          >
            {description}
          </p>
        )}
        {actions && (
          <div className="vx-hero-banner-actions flex flex-wrap items-center gap-md">
            {actions}
          </div>
        )}
      </div>
      {illustration && (
        <div className="vx-hero-banner-art" aria-hidden="true">
          {illustration}
        </div>
      )}
    </header>
  );
}

/** Original template artwork. Geometry is decorative; all paint follows DS tokens. */
export function WorkspaceIllustration() {
  return (
    <svg viewBox="0 0 460 255" fill="none" aria-hidden="true" focusable="false">
      <g stroke="currentColor" opacity=".16">
        {Array.from({ length: 13 }, (_, index) => (
          <path
            key={index}
            d={`M${30 + index * 17} ${155 - index * 8}l204 96 M${30 + index * 17} ${155 + index * 8}l204 -96`}
          />
        ))}
      </g>
      <g stroke="currentColor" strokeLinejoin="round">
        <path
          fill="var(--primary-muted)"
          strokeOpacity=".55"
          d="M81 159 232 88l153 71-153 73Z"
        />
        <path
          fill="var(--card)"
          strokeOpacity=".55"
          d="M106 123 232 64l126 59-126 60Z"
        />
        <path
          fill="var(--primary-muted)"
          strokeOpacity=".55"
          d="M132 87 232 40l100 47-100 48Z"
        />
        <path
          opacity=".48"
          d="M132 87v48l100 48 100-48V87M232 135v48M182 64v47l100 48M282 64v47l-100 48"
          strokeDasharray="4 4"
        />
        <path
          opacity=".72"
          d="M155 157l41-19 36 17 54-25 42 20"
          strokeWidth="1.5"
        />
        {[
          [155, 157],
          [232, 155],
          [286, 130],
          [328, 150],
          [232, 40],
        ].map(([cx, cy], index) => (
          <circle
            key={index}
            cx={cx}
            cy={cy}
            r="4"
            fill="var(--card)"
            strokeWidth="2"
          />
        ))}
      </g>
    </svg>
  );
}
