import { forwardRef, type HTMLAttributes } from "react";

/** Modern intrinsic sizing; Base UI has no separate aspect-ratio primitive. */
export interface AspectRatioProps extends HTMLAttributes<HTMLDivElement> {
  ratio?: number;
}

export const AspectRatio = forwardRef<HTMLDivElement, AspectRatioProps>(
  function AspectRatio({ ratio = 1, style, ...props }, ref) {
    return (
      <div
        ref={ref}
        style={{
          aspectRatio: Number.isFinite(ratio) && ratio > 0 ? ratio : 1,
          ...style,
        }}
        {...props}
      />
    );
  },
);
