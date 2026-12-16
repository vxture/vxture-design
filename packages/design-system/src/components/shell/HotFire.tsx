import { cn } from "@vxture/design-ui";
import { hotFireSrc, hotFireSrcSet } from "./hot-fire-assets";
/** Shared full-color hot marker; 1x/2x/3x artwork, displayed at 16px. */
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
      width={32}
      height={16}
      alt={label}
      title={label}
      className={cn("h-icon-sm w-icon-xl shrink-0 object-contain", className)}
    />
  );
}
export { hotFireSrc, hotFireSrcSet };
