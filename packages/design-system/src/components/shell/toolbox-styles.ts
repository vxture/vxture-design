/**
 * Shared shell toolbar geometry; wrappers do not define competing visual rules.
 * @package @vxture/design-system
 * @layer Presentation
 * @category Components - Shell
 */
import { interactive } from "@vxture/design-ui/styles";
export const shellToolButton = `${interactive} relative inline-flex size-icon-xl shrink-0 items-center justify-center rounded-md text-muted-foreground transition-colors duration-fast hover:bg-primary-muted-hover hover:text-primary-text focus-visible:bg-primary-muted-hover aria-pressed:bg-primary-muted-hover aria-pressed:text-primary-text`;
export const shellToolGroup =
  "inline-flex h-control-md shrink-0 items-center gap-1 p-0 rounded-lg transition-colors duration-fast hover:bg-accent focus-within:bg-accent";
