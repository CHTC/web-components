'use client'

import Link from "next/link";
import {alpha, type Theme} from "@mui/material/styles";

import {createBaseTheme} from "../createBaseTheme";
import {bootstrapUtilities} from "./bootstrapUtilities";

/** The HTCondor red: the bird in the logo, links on hover, accent rules. */
export const HTCONDOR_RED = "#d31145";
/** The charcoal of the logotype, links, buttons and the navigation. */
export const HTCONDOR_CHARCOAL = "#424242";
/** Body text. */
export const HTCONDOR_TEXT = "#212529";

/** Bootstrap 5's grey scale; `grey.100` is `bg-light` and `grey.200` the menu drawer. */
const GREY = {
  50: "#f8f9fa",
  100: "#f8f9fa",
  200: "#e9ecef",
  300: "#dee2e6",
  400: "#ced4da",
  500: "#adb5bd",
  600: "#6c757d",
  700: "#495057",
  800: "#343a40",
  900: "#212529",
};

/** Bootstrap 5's grid breakpoints, less `xxl` (1400px), which the container handles itself. */
const BREAKPOINTS = {xs: 0, sm: 576, md: 768, lg: 992, xl: 1200};

/** Bootstrap's `.btn:hover` shades: 15% black for the background, 20% for the border. */
const BUTTON_SHADES = {
  primary: {hover: "#383838", hoverBorder: "#353535", focus: "rgba(94, 94, 94, 0.5)"},
  secondary: {hover: "#b30e3b", hoverBorder: "#a90e37", focus: "rgba(218, 53, 97, 0.5)"},
};

/** Headings use the regular Helvetica Neue face at weight 500. */
const HEADING_FONT = [
  "\"Helvetica Neue\"",
  "Helvetica",
  "Arial",
  "\"Lucida Grande\"",
  "sans-serif",
].join(",");

/** Body copy uses the light Helvetica Neue face where the system has it. */
const BODY_FONT = "\"HelveticaNeue-Light\",\"Helvetica Neue Light\"";

const up = (px: number) => `@media (min-width:${px}px)`;

/**
 * A heading variant at Bootstrap's size. With `rfs`, the size follows
 * Bootstrap's responsive font sizes: `calc(<base> + <vw>)` below the `xl`
 * breakpoint and the fixed `fontSize` from there up.
 */
const heading = (fontSize: string, rfs?: {base: string; vw: string}) => ({
  fontFamily: HEADING_FONT,
  fontWeight: 500,
  lineHeight: 1.2,
  ...(rfs
    ? {
      fontSize: `calc(${rfs.base} + ${rfs.vw})`,
      [up(BREAKPOINTS.xl)]: {fontSize},
    }
    : {fontSize}),
});

/**
 * The HTCondor theme: charcoal primary, red secondary, Helvetica Neue
 * throughout, and Bootstrap 5's breakpoints, greys, type scale, radii,
 * buttons and container.
 *
 * The root font size steps from 14px to 16px (md) to 18px (xl), and spacing
 * is in rem (one unit is 0.5rem), so text and space grow together.
 */
const theme = createBaseTheme({
  breakpoints: {values: BREAKPOINTS},
  spacing: (factor: number) => `${factor * 0.5}rem`,
  palette: {
    primary: {
      main: HTCONDOR_CHARCOAL,
      contrastText: "#ffffff",
    },
    secondary: {
      main: HTCONDOR_RED,
      contrastText: "#ffffff",
    },
    text: {
      primary: HTCONDOR_TEXT,
      secondary: GREY[600],
    },
    grey: GREY,
    divider: alpha(HTCONDOR_TEXT, 0.25),
  },
  bodyFontFamily: BODY_FONT,
  responsiveFontSizes: false,
  typography: {
    h1: heading("2.5rem", {base: "1.375rem", vw: "1.5vw"}),
    h2: heading("2rem", {base: "1.325rem", vw: "0.9vw"}),
    h3: heading("1.75rem", {base: "1.3rem", vw: "0.6vw"}),
    h4: heading("1.5rem", {base: "1.275rem", vw: "0.3vw"}),
    h5: heading("1.25rem"),
    h6: heading("1rem"),
    body1: {fontSize: "1rem", lineHeight: 1.5},
    body2: {fontSize: "0.875rem", lineHeight: 1.5},
    button: {textTransform: "none", fontWeight: 400, fontSize: "1rem"},
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: (theme: Theme) => ({
        html: {
          // The browser's own text rendering, rather than CssBaseline's
          // antialiased smoothing, which thins the light body face.
          WebkitFontSmoothing: "auto",
          MozOsxFontSmoothing: "auto",
          fontSize: 14,
          [up(BREAKPOINTS.md)]: {fontSize: 16},
          [up(BREAKPOINTS.xl)]: {fontSize: 18},
        },
        // Plain elements get Bootstrap's reboot. `:where()` keeps these at zero
        // specificity, so any component class or `sx` style wins over them.
        ":where(a)": {
          color: HTCONDOR_CHARCOAL,
          textDecoration: "underline",
          transition: "color .1s linear",
        },
        ":where(a:hover)": {
          color: HTCONDOR_RED,
        },
        ":where(a:not([href]):not([class]), a:not([href]):not([class]):hover)": {
          color: "inherit",
          textDecoration: "none",
        },
        ":where(p)": {marginTop: 0, marginBottom: "1rem"},
        ":where(h1, h2, h3, h4, h5, h6)": {marginTop: 0, marginBottom: "0.5rem"},
        ":where(h1)": theme.typography.h1,
        ":where(h2)": theme.typography.h2,
        ":where(h3)": theme.typography.h3,
        ":where(h4)": theme.typography.h4,
        ":where(h5)": theme.typography.h5,
        ":where(h6)": theme.typography.h6,
        ":where(ul, ol)": {marginTop: 0, marginBottom: "1rem", paddingLeft: "2rem"},
        ":where(ol ol, ul ul, ol ul, ul ol)": {marginBottom: 0},
        ":where(dl)": {marginTop: 0, marginBottom: "1rem"},
        ":where(dt)": {fontWeight: 700},
        ":where(dd)": {marginBottom: "0.5rem", marginLeft: 0},
        ":where(small)": {fontSize: "0.875em"},
        ":where(code)": {fontSize: "0.875em", color: "#d63384", wordWrap: "break-word"},
        ":where(pre)": {
          display: "block",
          marginTop: 0,
          marginBottom: "1rem",
          overflow: "auto",
          fontSize: "0.875em",
          fontFamily: "monospace",
          backgroundColor: "whitesmoke",
          padding: 15,
          outline: "lightgray solid 1px",
        },
        ":where(pre code)": {fontSize: "inherit", color: "inherit", wordBreak: "normal"},
        ":where(hr)": {
          margin: "1rem 0",
          color: "inherit",
          backgroundColor: "currentColor",
          border: 0,
          opacity: 0.25,
          height: 1,
        },
        ...bootstrapUtilities,
      }),
    },
    MuiLink: {
      defaultProps: {
        component: Link,
        color: "primary",
        underline: "always",
      },
      styleOverrides: {
        root: {
          textDecorationColor: "currentColor",
          transition: "color .1s linear",
          "&:hover": {
            color: HTCONDOR_RED,
          },
        },
      },
    },
    MuiTypography: {
      styleOverrides: {
        paragraph: {marginBottom: "1rem"},
      },
    },
    MuiButtonBase: {
      defaultProps: {
        LinkComponent: Link,
        disableRipple: true,
      },
    },
    MuiButton: {
      defaultProps: {
        disableElevation: true,
        disableRipple: true,
      },
      styleOverrides: {
        root: {
          minWidth: "auto",
          textAlign: "center",
          border: "1px solid transparent",
          borderRadius: "0.25rem",
          padding: "0.375rem 0.75rem",
          lineHeight: 1.5,
          transition: "color .15s ease-in-out, background-color .15s ease-in-out, border-color .15s ease-in-out, box-shadow .15s ease-in-out",
          "&.Mui-focusVisible": {
            boxShadow: `0 0 0 .25rem ${alpha(HTCONDOR_CHARCOAL, 0.5)}`,
          },
        },
        containedPrimary: {
          borderColor: HTCONDOR_CHARCOAL,
          "&:hover": {
            color: "#ffffff",
            backgroundColor: BUTTON_SHADES.primary.hover,
            borderColor: BUTTON_SHADES.primary.hoverBorder,
          },
          "&.Mui-focusVisible": {
            boxShadow: `0 0 0 .25rem ${BUTTON_SHADES.primary.focus}`,
          },
        },
        containedSecondary: {
          borderColor: HTCONDOR_RED,
          "&:hover": {
            color: "#ffffff",
            backgroundColor: BUTTON_SHADES.secondary.hover,
            borderColor: BUTTON_SHADES.secondary.hoverBorder,
          },
          "&.Mui-focusVisible": {
            boxShadow: `0 0 0 .25rem ${BUTTON_SHADES.secondary.focus}`,
          },
        },
        outlinedPrimary: {
          borderColor: HTCONDOR_CHARCOAL,
          "&:hover": {
            color: "#ffffff",
            backgroundColor: HTCONDOR_CHARCOAL,
            borderColor: HTCONDOR_CHARCOAL,
          },
        },
        outlinedSecondary: {
          borderColor: HTCONDOR_RED,
          "&:hover": {
            color: "#ffffff",
            backgroundColor: HTCONDOR_RED,
            borderColor: HTCONDOR_RED,
          },
          "&.Mui-focusVisible": {
            boxShadow: `0 0 0 .25rem ${alpha(HTCONDOR_RED, 0.5)}`,
          },
        },
        sizeSmall: {
          borderRadius: "0.2rem",
          padding: "0.25rem 0.5rem",
          fontSize: "0.875rem",
        },
        sizeLarge: {
          borderRadius: "0.3rem",
          padding: "0.5rem 1rem",
          fontSize: "1.25rem",
        },
      },
    },
    MuiCardContent: {
      styleOverrides: {
        // Bootstrap's `.card-body`.
        root: {
          padding: "1rem",
          "&:last-child": {paddingBottom: "1rem"},
        },
      },
    },
    MuiCard: {
      defaultProps: {
        variant: "outlined",
      },
      styleOverrides: {
        root: {
          borderRadius: "0.25rem",
          borderColor: "#4E4E50",
          overflowWrap: "break-word",
        },
      },
    },
    MuiCollapse: {
      styleOverrides: {
        // Bootstrap's `.collapse:not(.show)`: a closed section takes no space.
        hidden: {
          display: "none",
        },
      },
    },
    MuiContainer: {
      styleOverrides: {
        // Bootstrap's 1.5rem gutter at every width.
        root: ({ownerState}) => ownerState.disableGutters ? {} : {
          paddingLeft: "0.75rem",
          paddingRight: "0.75rem",
          [up(BREAKPOINTS.sm)]: {paddingLeft: "0.75rem", paddingRight: "0.75rem"},
        },
        // `container-xxl`: full width below 1400px, 1320px from there up.
        maxWidthXl: {
          maxWidth: "100%",
          [up(BREAKPOINTS.xl)]: {maxWidth: "100%"},
          [up(1400)]: {maxWidth: 1320},
        },
      },
    },
  },
});

export default theme;
