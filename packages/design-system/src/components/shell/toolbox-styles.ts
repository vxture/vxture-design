/**
 * Shared shell toolbar geometry; wrappers do not define competing visual rules.
 * @package @vxture/design-system
 * @layer Presentation
 * @category Components - Shell
 */
import { interactive } from "@vxture/design-ui/styles";
export const shellToolButton = `${interactive} relative inline-flex size-icon-xl shrink-0 items-center justify-center rounded-md text-muted-foreground transition-colors duration-fast hover:bg-card hover:text-foreground aria-pressed:text-foreground`;
export const shellToolGroup =
  "inline-flex shrink-0 items-center gap-(--vx-spacing) rounded-lg transition-colors duration-fast hover:bg-accent focus-within:bg-accent";
