/** Typography roles: product structure, local emphasis and reading remain distinct. */
export const TEXT_LADDER = [
  "3xs",
  "2xs",
  "xs",
  "sm",
  "base",
  "lg",
  "xl",
  "2xl",
  "3xl",
  "4xl",
  "5xl",
  "6xl",
  "7xl",
  "8xl",
  "9xl",
];
export const SIZE_MODE_SHIFT = [-1, 0, 1];
export const TIGHT_LEADING_ROLES = /^display-/;
export const CAPS_ROLES = new Set(["overline"]);
export const CAPS_TRACKING = "--vx-tracking-wider";
export const CJK_SELECTOR = ":lang(zh)";
// Explicit role line heights already accommodate mixed Chinese/Latin text.
export const CJK_LEADING_ADD = 0;
const sizes = {
  12: "xs",
  14: "sm",
  16: "base",
  18: "lg",
  20: "xl",
  24: "2xl",
  30: "3xl",
  36: "4xl",
  48: "5xl",
  60: "6xl",
  72: "7xl",
  96: "8xl",
};
const role = (name, weight, px, lines, family = "sans") => [
  name,
  family,
  weight,
  sizes[px[1]],
  { modes: px.map((p) => sizes[p]), lineHeights: lines },
];
export const TYPE_ROLES = [
  role("display-xl", "semibold", [60, 72, 96], [72, 84, 108]),
  role("display-lg", "semibold", [48, 60, 72], [56, 72, 84]),
  role("display-default", "semibold", [36, 48, 60], [44, 56, 72]),
  role("display-sm", "semibold", [30, 36, 48], [40, 44, 56]),
  role("display-xs", "semibold", [24, 30, 36], [32, 40, 44]),
  role("heading-xl", "semibold", [20, 24, 30], [28, 32, 40]),
  role("heading-lg", "semibold", [18, 20, 24], [26, 28, 32]),
  role("heading-default", "semibold", [16, 18, 20], [24, 26, 28]),
  role("heading-sm", "semibold", [14, 16, 18], [20, 24, 26]),
  role("title-lg", "semibold", [16, 18, 20], [24, 26, 28]),
  role("title-default", "semibold", [14, 16, 18], [22, 24, 26]),
  role("title-sm", "semibold", [12, 14, 16], [20, 22, 24]),
  role("body-lg", "normal", [14, 16, 18], [22, 24, 26]),
  role("body-default", "normal", [12, 14, 16], [20, 22, 24]),
  role("body-sm", "normal", [12, 12, 14], [20, 20, 22]),
  role("label-lg", "medium", [12, 14, 16], [16, 20, 24]),
  role("label-default", "medium", [12, 12, 14], [16, 16, 20]),
  role("label-sm", "medium", [12, 12, 12], [16, 16, 16]),
  role("code-lg", "normal", [12, 14, 16], [20, 22, 24], "mono"),
  role("code-default", "normal", [12, 12, 14], [20, 20, 22], "mono"),
  role("code-sm", "normal", [12, 12, 12], [20, 20, 20], "mono"),
];
/** Old public roles remain aliases for compatibility, never separate specifications. */
export const TYPE_ALIASES = {
  display: "display-default",
  "display-md": "display-lg",
  heading: "heading-default",
  "heading-1": "heading-default",
  "heading-2": "heading-sm",
  "heading-3": "title-default",
  title: "title-default",
  body: "body-default",
  "body-large": "body-lg",
  "body-small": "body-sm",
  // Label aliases retain metadata semantics; controls explicitly use label-lg.
  label: "label-default",
  "label-small": "label-default",
  "label-micro": "label-sm",
  code: "code-default",
  overline: "label-sm",
};
export const TYPE_GROUP_ORDER = [
  "display",
  "heading",
  "title",
  "body",
  "label",
  "code",
  "overline",
];
