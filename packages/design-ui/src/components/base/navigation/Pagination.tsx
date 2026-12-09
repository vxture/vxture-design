import type { ComponentProps } from "react";
import { cn } from "../../../utils/cn";
import { buttonVariants } from "../form/Button";
import { Icon } from "../../../icons";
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
      className={cn("flex flex-row items-center gap-2xs", className)}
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
export function PaginationLink({
  className,
  isActive,
  size = "icon-default",
  ...props
}: PaginationLinkProps) {
  return (
    <a
      aria-current={isActive ? "page" : undefined}
      className={cn(
        buttonVariants({ variant: isActive ? "outline" : "ghost", size }),
        className,
      )}
      {...props}
    />
  );
}
export function PaginationPrevious({
  children = "Previous",
  ...props
}: PaginationLinkProps) {
  return (
    <PaginationLink aria-label="Go to previous page" size="default" {...props}>
      <Icon name="chevron-left" size="sm" />
      {children}
    </PaginationLink>
  );
}
export function PaginationNext({
  children = "Next",
  ...props
}: PaginationLinkProps) {
  return (
    <PaginationLink aria-label="Go to next page" size="default" {...props}>
      {children}
      <Icon name="chevron-right" size="sm" />
    </PaginationLink>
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
