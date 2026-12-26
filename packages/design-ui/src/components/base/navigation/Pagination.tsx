import type { ComponentProps } from "react";
import { cn } from "../../../utils/cn";
import { buttonVariants } from "../form/Button";
import { Icon } from "../../../icons";
import { paginationControl } from "./pagination-control";
/** Navigation shell used by the public Pagination composition. */
export function Pagination({ className, ...props }: ComponentProps<"nav">) {
  return (
    <nav
      role="navigation"
      aria-label="pagination"
      className={cn("mx-auto flex w-full justify-center", className)}
      {...props}
    />
  );
}
export function PaginationContent({
  className,
  ...props
}: ComponentProps<"ul">) {
  return (
    <ul
      className={cn("flex flex-row flex-wrap items-center gap-2xs", className)}
      {...props}
    />
  );
}
export function PaginationItem(props: ComponentProps<"li">) {
  return <li {...props} />;
}
export type PaginationLinkProps = ComponentProps<"a"> & {
  isActive?: boolean;
  size?: "default" | "sm" | "lg" | "icon-default";
};
function PaginationAnchor({
  className,
  isActive,
  size,
  step,
  ...props
}: PaginationLinkProps & { step?: boolean }) {
  const control = step
    ? paginationControl.step
    : isActive
      ? paginationControl.current
      : paginationControl.page;
  return (
    <a
      aria-current={isActive ? "page" : undefined}
      title={props["aria-label"]}
      className={cn(
        buttonVariants({
          variant: control.variant,
          size: size ?? control.size,
        }),
        "className" in control && control.className,
        className,
      )}
      {...props}
    />
  );
}
export function PaginationLink(props: PaginationLinkProps) {
  return <PaginationAnchor {...props} />;
}

export function PaginationPrevious({
  children,
  size = children == null ? "icon-default" : "default",
  ...props
}: PaginationLinkProps) {
  return (
    <PaginationAnchor
      step
      aria-label="Go to previous page"
      size={size}
      {...props}
    >
      <Icon name="chevron-left" size="sm" />
      {children}
    </PaginationAnchor>
  );
}
export function PaginationNext({
  children,
  size = children == null ? "icon-default" : "default",
  ...props
}: PaginationLinkProps) {
  return (
    <PaginationAnchor step aria-label="Go to next page" size={size} {...props}>
      {children}
      <Icon name="chevron-right" size="sm" />
    </PaginationAnchor>
  );
}
export function PaginationEllipsis({
  className,
  ...props
}: ComponentProps<"span">) {
  return (
    <span
      aria-hidden
      className={cn(
        "flex size-control-md items-center justify-center",
        className,
      )}
      {...props}
    >
      <Icon name="dots-three" size="sm" />
      <span className="sr-only">More pages</span>
    </span>
  );
}
