/**
 * Work-object summary shared by workspace homes and work lists.
 * @package @vxture/design-ui
 * @layer Presentation
 * @category Components - Data
 */
import * as React from "react";
import { cn } from "../../../utils/cn";
import { interactive } from "../../../styles/recipes";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "../../base/display/Card";
import { Button } from "../../base/form/Button";
import { StatusBadge } from "../../base/display/StatusBadge";
import { Icon, type IconName } from "../../../icons";
import type { Tone } from "../../tone";
import { ActionMenu, type ActionMenuItem } from "./ActionMenu";
import { StageProgress, type StageProgressProps } from "./StageProgress";

export interface WorkCardProps {
  readonly title: string;
  readonly description?: string;
  readonly category: string;
  readonly icon?: IconName;
  readonly status: { readonly label: string; readonly tone: Tone };
  readonly participants?: React.ReactNode;
  readonly progress?: StageProgressProps;
  readonly updatedAt: string;
  readonly updatedLabel: string;
  readonly href?: string;
  readonly onOpen?: React.MouseEventHandler<HTMLAnchorElement>;
  readonly openLabel: string;
  readonly menu?: {
    readonly label: string;
    readonly items: readonly ActionMenuItem[];
  };
}

export function WorkCard({
  title,
  description,
  category,
  icon = "folder",
  status,
  participants,
  progress,
  updatedAt,
  updatedLabel,
  href,
  onOpen,
  openLabel,
  menu,
}: WorkCardProps) {
  return (
    <Card
      data-slot="work-card"
      data-tone={status.tone}
      data-running={progress?.running ?? false}
      appearance="brand"
      className="vx-work-card h-full min-w-0 gap-lg"
    >
      <CardHeader className="gap-md">
        <div className="flex flex-wrap items-center justify-between gap-sm">
          <span className="flex min-w-0 items-center gap-xs text-body-small text-muted-foreground">
            <Icon name={icon} size="sm" aria-hidden="true" />
            {category}
          </span>
          <StatusBadge tone={status.tone}>{status.label}</StatusBadge>
        </div>
        <CardTitle>
          {href ? (
            <a
              href={href}
              onClick={onOpen}
              className={cn(
                interactive,
                "vx-work-card-title rounded-sm hover:text-primary-text",
              )}
            >
              {title}
            </a>
          ) : (
            title
          )}
        </CardTitle>
        {description && <CardDescription>{description}</CardDescription>}
      </CardHeader>
      {(participants || progress) && (
        <CardContent className="flex flex-col gap-lg">
          {participants && (
            <div className="flex flex-wrap items-center gap-lg text-body-small text-muted-foreground">
              {participants}
            </div>
          )}
          {progress && <StageProgress {...progress} />}
        </CardContent>
      )}
      <CardFooter className="flex-wrap justify-between gap-sm">
        <time
          dateTime={updatedAt}
          className="flex items-center gap-xs text-body-small text-muted-foreground"
        >
          <Icon name="timer" size="sm" aria-hidden="true" />
          {updatedLabel}
        </time>
        <div className="flex items-center gap-xs">
          {href && (
            <Button
              variant="outline"
              nativeButton={false}
              render={<a href={href} onClick={onOpen} />}
            >
              {openLabel}
              <Icon name="arrow-right" size="sm" aria-hidden="true" />
            </Button>
          )}
          {menu && <ActionMenu label={menu.label} items={menu.items} />}
        </div>
      </CardFooter>
    </Card>
  );
}
