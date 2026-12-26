import { cn } from "@vxture/design-ui";
import { hotFireSrc, hotFireSrcSet } from "./hot-fire-assets";
/** Shared 16px flame with density variants. */
export function HotFire({
  label = "Hot",
  className,
}: {
  label?: string;
  className?: string;
}) {
  return (
    <img
      src={hotFireSrc}
      srcSet={hotFireSrcSet}
      width={16}
      height={16}
      alt={label}
      title={label}
      className={cn("size-icon-sm shrink-0 object-contain", className)}
    />
  );
}
export { hotFireSrc, hotFireSrcSet };
