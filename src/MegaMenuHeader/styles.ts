import {decomposeColor, hslToRgb, type Theme} from "@mui/material/styles";

/**
 * Raises a colour's HSL lightness by `amount` (0–1), the way Sass's
 * `lighten()` does. MUI's `lighten()` mixes with white instead, which gives
 * a different grey.
 */
export function raiseLightness(color: string, amount: number): string {
  const {type, values} = decomposeColor(color);
  if (type !== "rgb" && type !== "rgba") return color;

  const [r, g, b] = values.slice(0, 3).map((v) => Number(v) / 255);
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const l = (max + min) / 2;
  let h = 0;
  let s = 0;
  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
    if (max === r) h = (g - b) / d + (g < b ? 6 : 0);
    else if (max === g) h = (b - r) / d + 2;
    else h = (r - g) / d + 4;
    h *= 60;
  }
  return hslToRgb(`hsl(${h}, ${s * 100}%, ${Math.min(1, l + amount) * 100}%)`);
}

/** The downward triangle after a menu toggle's label. */
export const caretSx = {
  "&::after": {
    display: "inline-block",
    marginLeft: "0.255em",
    verticalAlign: "0.255em",
    content: '""',
    borderTop: "0.3em solid",
    borderRight: "0.3em solid transparent",
    borderBottom: 0,
    borderLeft: "0.3em solid transparent",
  },
} as const;

/** Strips a `<button>` down so it can be styled like text. */
export const resetButtonSx = {
  appearance: "none",
  background: "none",
  border: 0,
  margin: 0,
  font: "inherit",
  cursor: "pointer",
  textAlign: "left",
} as const;

/** A top-level menu label: in the desktop bar and in the mobile list. */
export const navLinkSx = (theme: Theme) => {
  const hover = raiseLightness(theme.palette.primary.main, 0.25);
  return {
    display: "block",
    fontSize: "1rem",
    lineHeight: 1.5,
    fontWeight: 400,
    color: theme.palette.primary.main,
    textDecoration: "none",
    transition: "color .15s ease-in-out",
    "&:hover, &:focus": {color: hover},
    "&[aria-expanded='true']": {color: theme.palette.primary.main},
  };
};
