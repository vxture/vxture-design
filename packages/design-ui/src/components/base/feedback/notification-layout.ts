/**
 * Shared geometry for transient and persistent notifications.
 * @package @vxture/design-ui
 * @layer Presentation
 * @category Components - Feedback
 */
export const notificationColumns = (hasIcon: boolean) =>
  hasIcon
    ? "grid grid-cols-[auto_minmax(0,1fr)_auto_auto] gap-x-sm gap-y-2xs"
    : "grid grid-cols-[minmax(0,1fr)_auto_auto] gap-x-sm gap-y-2xs";
export const notificationTitle =
  "row-start-1 flex min-h-control-md min-w-0 items-center break-words text-body-default font-medium";
export const notificationIcon =
  "col-start-1 row-start-1 flex h-control-md items-center justify-center";
export const notificationActions =
  "row-start-1 flex min-h-control-md items-center justify-end gap-xs";
export const notificationTextColumn = (hasIcon: boolean) =>
  hasIcon ? "col-start-2" : "col-start-1";
export const notificationActionColumn = (hasIcon: boolean) =>
  hasIcon ? "col-start-3" : "col-start-2";
export const notificationCloseColumn = (hasIcon: boolean) =>
  hasIcon ? "col-start-4" : "col-start-3";
