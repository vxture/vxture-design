/** A single control recipe for native links and controlled pagination buttons. */
export const paginationControl = {
  page: { variant: "ghost", size: "default", className: "min-w-control-md" },
  current: {
    variant: "default",
    size: "default",
    className: "min-w-control-md",
  },
  step: { variant: "outline", size: "icon-default" },
} as const;
