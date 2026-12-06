import * as React from "react";
import { mergeProps } from "@base-ui/react/merge-props";
import type { useRender } from "@base-ui/react/use-render";

/** Native presentation only: keep the server entry free of client hooks. */
export function renderPresentation<Element extends HTMLElement>(
  tag: "span" | "a",
  render: useRender.RenderProp | undefined,
  props: Record<string, unknown>,
  ref: React.ForwardedRef<Element>,
): React.ReactElement {
  const combined: React.HTMLAttributes<Element> & {
    ref: React.ForwardedRef<Element>;
  } = { ...props, ref };
  if (typeof render === "function") return render(combined, {});
  if (React.isValidElement<Record<string, unknown>>(render)) {
    const childRef = render.props.ref as React.Ref<Element> | undefined;
    return React.cloneElement(render, {
      ...mergeProps(combined, render.props),
      ref: (node: Element | null) => {
        const cleanups: unknown[] = [ref, childRef].map((target) => {
          if (typeof target === "function") return target(node);
          if (target) target.current = node;
          return undefined;
        });
        return () => {
          [ref, childRef].forEach((target, index) => {
            const cleanup = cleanups[index];
            if (typeof cleanup === "function") cleanup();
            else if (typeof target === "function") target(null);
            else if (target) target.current = null;
          });
        };
      },
    });
  }
  return React.createElement(tag, combined);
}
