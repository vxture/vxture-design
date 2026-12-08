/**
 * AlertDialog.tsx - 阻断式确认对话框。
 * @package @vxture/design-ui
 *
 * @copyright Vxture Team
 * @layer Presentation
 * @category Components - Floating
 *
 * 结构照 shadcn 官方 AlertDialog，取值换成 T2 语义类。与 Dialog 的分工：
 * Dialog 是可以随手关掉的容器，AlertDialog 要求用户**表态**。两处差别：
 *
 *   · **没有 X 关闭钮**——顺手一点就溜走的出口不该存在
 *   · **点遮罩不关**（Base UI AlertDialog 原语自身的行为）——误点不该等于放弃
 *
 * ⚠ **Esc 仍然关得掉**，这是有意的，不是漏网。原注写的「Esc 与点遮罩也不关」
 * 错了一半（2026-08-26 写浮层族回归测试时实测：Esc 触发 onOpenChange，外点不
 * 触发）。而这个行为是**对的**：没有键盘出路的模态是键盘陷阱，读屏与纯键盘
 * 用户会被锁死在里面。「要求表态」靠的是拿掉随手可点的出口，不是堵死所有出口。
 *
 * Action / Cancel 不重写按钮样式，直接引 Button 的 `buttonVariants`——上游同款
 * 做法。落锤动作若不可撤销，调用方给 Action 传
 * `buttonVariants({ variant: "destructive-strong" })`。
 */

import * as React from "react";
import { AlertDialog as AlertDialogPrimitive } from "@base-ui/react/alert-dialog";
import type { DSBaseProps } from "../../../utils/base-ui";
import { cn } from "../../../utils/cn";
import { textRoles, overlayMotion, panel } from "../../../styles/recipes";
import { buttonVariants } from "../form/Button";
import {
  overlayAnchorClass,
  type OverlayPosition,
} from "../../overlayPosition";

export interface AlertDialogProps extends DSBaseProps<
  React.ComponentPropsWithoutRef<typeof AlertDialogPrimitive.Root>
> {}

export interface AlertDialogTriggerProps extends DSBaseProps<
  React.ComponentPropsWithoutRef<typeof AlertDialogPrimitive.Trigger>
> {}

export interface AlertDialogPortalProps extends DSBaseProps<
  React.ComponentPropsWithoutRef<typeof AlertDialogPrimitive.Portal>
> {}

export interface AlertDialogOverlayProps extends DSBaseProps<
  React.ComponentPropsWithoutRef<typeof AlertDialogPrimitive.Backdrop>
> {}

export interface AlertDialogContentProps extends DSBaseProps<
  React.ComponentPropsWithoutRef<typeof AlertDialogPrimitive.Popup>
> {
  /**
   * 面板钉在视口的哪个位置。默认居中——这是既有行为，不动。
   *
   * 开这个口子是因为落点该由使用它的平台定，不该由 DS 定死
   * （owner 2026-09-22）。`center` 那一档逐字保留原来的
   * `left-[50%] top-[50%] + translate`。
   */
  readonly position?: OverlayPosition;
}

export interface AlertDialogHeaderProps extends React.HTMLAttributes<HTMLDivElement> {}

export interface AlertDialogFooterProps extends React.HTMLAttributes<HTMLDivElement> {}

export interface AlertDialogTitleProps extends DSBaseProps<
  React.ComponentPropsWithoutRef<typeof AlertDialogPrimitive.Title>
> {}

export interface AlertDialogDescriptionProps extends DSBaseProps<
  React.ComponentPropsWithoutRef<typeof AlertDialogPrimitive.Description>
> {}

export interface AlertDialogActionProps extends DSBaseProps<
  React.ComponentPropsWithoutRef<typeof AlertDialogPrimitive.Close>
> {}

export interface AlertDialogCancelProps extends DSBaseProps<
  React.ComponentPropsWithoutRef<typeof AlertDialogPrimitive.Close>
> {}

const AlertDialog = AlertDialogPrimitive.Root;

const AlertDialogTrigger = AlertDialogPrimitive.Trigger;

const AlertDialogPortal = AlertDialogPrimitive.Portal;

const AlertDialogOverlay = React.forwardRef<
  HTMLDivElement,
  AlertDialogOverlayProps
>(function AlertDialogOverlay({ className, ...props }, ref) {
  return (
    <AlertDialogPrimitive.Backdrop
      ref={ref}
      className={cn(
        "fixed inset-0 z-modal bg-scrim",
        // 同 Dialog：虚化传达"下层已失效"，不支持的浏览器只是少一层虚化。
        "supports-backdrop-filter:backdrop-blur-xs",
        "duration-fast data-open:animate-in data-open:fade-in-0",
        "data-closed:animate-out data-closed:fade-out-0",
        className,
      )}
      {...props}
    />
  );
});

const AlertDialogContent = React.forwardRef<
  HTMLDivElement,
  AlertDialogContentProps
>(function AlertDialogContent(
  { className, position = "center", ...props },
  ref,
) {
  return (
    <AlertDialogPortal>
      <AlertDialogOverlay />
      <AlertDialogPrimitive.Popup
        ref={ref}
        className={cn(
          // 同 Dialog：`max-w-lg` 会命中 --spacing-lg 而非面板宽，必须走 panel 族。
          "fixed z-modal grid w-full max-w-panel-md",
          /* 落点由挡位给；center 档就是原来那串 left/top + translate。 */
          overlayAnchorClass[position],
          "gap-lg p-xl outline-none",
          panel.base,
          panel.dialog,
          overlayMotion,
          className,
        )}
        {...props}
      />
    </AlertDialogPortal>
  );
});

const AlertDialogHeader = ({ className, ...props }: AlertDialogHeaderProps) => (
  <div
    className={cn(
      "flex flex-col space-y-xs text-center sm:text-left",
      className,
    )}
    {...props}
  />
);

const AlertDialogFooter = ({ className, ...props }: AlertDialogFooterProps) => (
  <div
    className={cn(
      "flex flex-col-reverse sm:flex-row sm:justify-end sm:space-x-sm",
      className,
    )}
    {...props}
  />
);

const AlertDialogTitle = React.forwardRef<
  HTMLHeadingElement,
  AlertDialogTitleProps
>(function AlertDialogTitle({ className, ...props }, ref) {
  return (
    <AlertDialogPrimitive.Title
      ref={ref}
      // Heading semantics belong to the primitive; the visual default belongs to DS.
      className={cn(textRoles.panelTitle, className)}
      {...props}
    />
  );
});

const AlertDialogDescription = React.forwardRef<
  HTMLParagraphElement,
  AlertDialogDescriptionProps
>(function AlertDialogDescription({ className, ...props }, ref) {
  return (
    <AlertDialogPrimitive.Description
      ref={ref}
      className={cn(textRoles.description, className)}
      {...props}
    />
  );
});

const AlertDialogAction = React.forwardRef<
  HTMLButtonElement,
  AlertDialogActionProps
>(function AlertDialogAction({ className, ...props }, ref) {
  return (
    <AlertDialogPrimitive.Close
      ref={ref}
      className={cn(buttonVariants(), className)}
      {...props}
    />
  );
});

const AlertDialogCancel = React.forwardRef<
  HTMLButtonElement,
  AlertDialogCancelProps
>(function AlertDialogCancel({ className, ...props }, ref) {
  return (
    <AlertDialogPrimitive.Close
      ref={ref}
      className={cn(buttonVariants({ variant: "outline" }), className)}
      {...props}
    />
  );
});

AlertDialogOverlay.displayName = "AlertDialogOverlay";
AlertDialogContent.displayName = "AlertDialogContent";
AlertDialogHeader.displayName = "AlertDialogHeader";
AlertDialogFooter.displayName = "AlertDialogFooter";
AlertDialogTitle.displayName = "AlertDialogTitle";
AlertDialogDescription.displayName =
  AlertDialogPrimitive.Description.displayName;
AlertDialogAction.displayName = "AlertDialogAction";
AlertDialogCancel.displayName = "AlertDialogCancel";

export {
  AlertDialog,
  AlertDialogPortal,
  AlertDialogOverlay,
  AlertDialogTrigger,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogFooter,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogAction,
  AlertDialogCancel,
};
